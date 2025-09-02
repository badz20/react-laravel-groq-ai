<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\File;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

use Smalot\PdfParser\Parser as PdfParser;
use Smalot\PdfParser\Document as PdfDocument;

use PhpOffice\PhpWord\IOFactory;
use PhpOffice\PhpWord\Element\Text as WordText;
use PhpOffice\PhpWord\Element\TextRun as WordTextRun;

use thiagoalessio\TesseractOCR\TesseractOCR;
use Throwable;

class FileController extends Controller
{
    public function upload(Request $request)
    {
        $request->validate([
            'file' => 'required|file|max:20480', // 20MB
        ]);

        // Ensure API key exists early
        $apiKey = env('GROQ_API_KEY');
        if (!$apiKey) {
            return response()->json([
                'message' => 'Groq API key is missing.',
                'error'   => 'Set GROQ_API_KEY in .env and run: php artisan config:clear',
            ], 500);
        }

        $uploaded  = $request->file('file');
        $extension = strtolower($uploaded->getClientOriginalExtension());

        // Store file first (so you keep the file even if AI fails)
        $path = $uploaded->store('uploads', 'public');

        // 1) Extract text
        try {
            $content = $this->extractText($uploaded->getRealPath(), $extension);
        } catch (Throwable $e) {
            Log::error('Text extraction failed', ['ext' => $extension, 'error' => $e->getMessage()]);
            return response()->json([
                'message' => 'Failed to read the file content.',
                'error'   => $e->getMessage(),
            ], 422);
        }

        if (!is_string($content) || trim($content) === '') {
            return response()->json([
                'message' => 'No readable text found in the uploaded file.',
                'error'   => 'Empty text after extraction',
            ], 422);
        }

        // 2) Limit prompt size (avoid model/context errors)
        // Groq/OpenAI-style models are happier with <= ~10k chars in user turn
        $limited = mb_substr($content, 0, 10000);

        // 3) Call Groq with proper error handling
        try {
            $response = Http::withToken($apiKey)->post(
                'https://api.groq.com/openai/v1/chat/completions',
                [
                    'model' => 'llama-3.1-8b-instant',
                    'messages' => [
                        [
                            'role' => 'system',
                            'content' => 'You summarize documents into a concise summary and 5 bullet key points.'
                        ],
                        [
                            'role' => 'user',
                            'content' => "Summarize the document below and list exactly 5 key points.\n\n---\n{$limited}\n---"
                        ],
                    ],
                    'temperature' => 0.2,
                ]
            );

            if ($response->failed()) {
                Log::error('Groq API failed', [
                    'status' => $response->status(),
                    'body'   => $response->body(),
                ]);

                return response()->json([
                    'message' => 'AI summarization failed.',
                    'error'   => $response->json() ?: $response->body(),
                ], 502);
            }

            $aiText = data_get($response->json(), 'choices.0.message.content', null);
            if (!$aiText) {
                Log::warning('Groq returned no content', ['json' => $response->json()]);
                return response()->json([
                    'message' => 'AI returned no content.',
                    'error'   => $response->json(),
                ], 502);
            }

        } catch (Throwable $e) {
            Log::error('Groq API exception', ['error' => $e->getMessage()]);
            return response()->json([
                'message' => 'AI summarization threw an exception.',
                'error'   => $e->getMessage(),
            ], 502);
        }

        // 4) Save to DB
        try {
            $file = File::create([
                'filename'      => $path,
                'original_name' => $uploaded->getClientOriginalName(),
                'mime_type'     => $uploaded->getMimeType(),
                'size'          => $uploaded->getSize(),
                'summary'       => $aiText,
                'key_points'    => [], // optional: parse bullets into array
            ]);
        } catch (Throwable $e) {
            Log::error('DB save failed (files table)', ['error' => $e->getMessage()]);
            return response()->json([
                'message' => 'Saved file to disk, but failed to store summary in DB.',
                'error'   => $e->getMessage(),
            ], 500);
        }

        return response()->json([
            'message' => 'File uploaded and summarized successfully.',
            'file'    => $file,
        ]);
    }

    /**
     * Extract text from common document types.
     * @throws \Exception on unsupported or missing dependencies.
     */
    private function extractText(string $path, string $ext): string
    {
        if (in_array($ext, ['txt', 'md'])) {
            return file_get_contents($path) ?: '';
        }

        if ($ext === 'pdf') {
            if (!class_exists(PdfParser::class)) {
                throw new \Exception('smalot/pdfparser not installed. Run: composer require smalot/pdfparser');
            }
            $parser = new PdfParser();
            /** @var PdfDocument $pdf */
            $pdf = $parser->parseFile($path);
            return $pdf->getText() ?: '';
        }

        if (in_array($ext, ['doc', 'docx'])) {
            if (!class_exists(IOFactory::class)) {
                throw new \Exception('phpoffice/phpword not installed. Run: composer require phpoffice/phpword');
            }
            $phpWord = IOFactory::load($path);
            $out = '';

            foreach ($phpWord->getSections() as $section) {
                foreach ($section->getElements() as $element) {
                    /** @var WordText|WordTextRun $element */
                    if (method_exists($element, 'getText')) {
                        $out .= $element->getText() . "\n";
                    } elseif ($element instanceof WordTextRun) {
                        foreach ($element->getElements() as $child) {
                            /** @var WordText $child */
                            if (method_exists($child, 'getText')) {
                                $out .= $child->getText() . "\n";
                            }
                        }
                    }
                }
            }
            return trim($out);
        }

        if (in_array($ext, ['jpg', 'jpeg', 'png'])) {
            if (!class_exists(TesseractOCR::class)) {
                throw new \Exception('thiagoalessio/tesseract_ocr not installed. Run: composer require thiagoalessio/tesseract_ocr and install Tesseract on OS.');
            }
            // If tesseract is not on PATH, you can set ->executable('/full/path/to/tesseract')
            return (new TesseractOCR($path))
                ->lang('eng') // add more like ->lang('eng','mal')
                ->run() ?: '';
        }

        throw new \Exception("Unsupported file type: .$ext");
    }
}
