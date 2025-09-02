<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use App\Models\VoiceInput;
use Illuminate\Support\Facades\Log;

class VoiceController extends Controller
{
    public function index()
    {
        $messages = VoiceInput::latest()->get();
        return view('voice', compact('messages'));
    }

    public function speechToText(Request $request)
    {
        if (!$request->hasFile('file')) {
            return response()->json(['error' => 'No file uploaded'], 400);
        }

        $file = $request->file('file');

        try {
            $response = Http::withToken(env('GROQ_API_KEY'))
                ->attach('file', file_get_contents($file->getRealPath()), $file->getClientOriginalName())
                ->post('https://api.groq.com/openai/v1/audio/transcriptions', [
                    'model' => 'whisper-large-v3',
                ]);

            Log::info("Groq Response:", $response->json());

            if ($response->failed()) {
                return response()->json(['error' => 'Groq API failed', 'details' => $response->body()], 500);
            }

            $transcript = $response->json()['text'] ?? 'No text returned';

            $voice = VoiceInput::create([
                'audio_path' => $file->store('uploads/audio', 'public'),
                'transcript' => $transcript,
            ]);

            return response()->json([
                // 'id' => $voice->id,
                'transcript' => $transcript,
                // 'time' => $voice->created_at->toDateTimeString()
            ]);
        } catch (\Exception $e) {
            Log::error("Speech-to-text error: ".$e->getMessage());
            return response()->json(['error' => 'Exception', 'message' => $e->getMessage()], 500);
        }
    }
}
