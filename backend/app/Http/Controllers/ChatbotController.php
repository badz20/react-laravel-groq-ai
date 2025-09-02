<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class ChatbotController extends Controller
{
    public function ask(Request $request)
{
    $question = $request->input('question');

    $students = DB::table('students')->get();

    $context = "Here is the student database:\n";
    foreach ($students as $student) {
        $context .= "ID: {$student->id}, Name: {$student->name}, Phone: {$student->phone}, Email: {$student->email}\n";
    }

    $response = Http::withToken(env('GROQ_API_KEY'))
        ->post('https://api.groq.com/openai/v1/chat/completions', [
            'model' => 'llama-3.1-8b-instant',
            'messages' => [
                ['role' => 'system', 'content' => "You are a chatbot that answers based on student database."],
                ['role' => 'user', 'content' => "Question: {$question}\n\nDatabase:\n{$context}"],
            ],
            'temperature' => 0.2,
        ]);

    // Debugging
    Log::info('Groq response status: ' . $response->status());
    Log::info('Groq response body: ' . $response->body());

    if ($response->successful()) {
        $answer = $response->json()['choices'][0]['message']['content'] ?? "Sorry, I could not answer.";
    } else {
        $answer = "Groq API error: " . $response->status();
    }

    return response()->json(['answer' => $answer]);
}

}
