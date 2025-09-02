<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class AIController extends Controller
{
    public function generateImage(Request $request)
    {
        $request->validate([
            'prompt' => 'required|string',
        ]);

        $prompt = $request->prompt;
        $imageBase64 = null;
        $lastResult = null;

        // Retry up to 3 times if model is loading
        $tries = 3;
        for ($i = 0; $i < $tries; $i++) {
            try {
                $response = Http::withHeaders([
                    'Authorization' => 'Bearer ' . env('HUGGINGFACE_API_KEY'),
                ])->post('https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-2', [
                    'inputs' => $prompt,
                ]);

                $lastResult = $response->json();
                Log::info('Hugging Face response: ' . json_encode($lastResult));

                // Check if image generated
                if (isset($lastResult[0]['generated_image'])) {
                    $imageBase64 = $lastResult[0]['generated_image'];
                    break;
                }

                // Wait 2 seconds before retry
                sleep(2);

            } catch (\Exception $e) {
                Log::error('HF Exception: ' . $e->getMessage());
            }
        }

        if (!$imageBase64) {
            return response()->json([
                'error' => 'Image generation failed',
                'details' => $lastResult ?? 'No response from Hugging Face',
            ], 500);
        }

        return response()->json([
            'image' => [
                'prompt' => $prompt,
                'image_base64' => $imageBase64,
            ],
        ]);
    }
}
