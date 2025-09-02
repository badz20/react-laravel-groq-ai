<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\StudentController;
use App\Http\Controllers\LecturerController;
use App\Http\Controllers\ChatbotController;
use App\Http\Controllers\VoiceController;
use App\Http\Controllers\FileController;
use App\Http\Controllers\AIController;

Route::get('/students', [StudentController::class, 'index'])->name('students.index');
Route::get('/students/{id}', [StudentController::class, 'show'])->name('students.show');
Route::post('/students', [StudentController::class, 'store'])->name('students.store');
Route::put('/students/{student}/edit', [StudentController::class, 'update'])->name('students.update');
Route::delete('/students/{student}', [StudentController::class, 'destroy'])->name('students.destroy');

Route::get('/lecturers', [LecturerController::class, 'index'])->name('lecturers.index');
Route::post('/lecturers/create', [LecturerController::class, 'store'])->name('lecturers.store');
Route::get('/lecturers/{id}/edit', [LecturerController::class, 'edit'])->name('lecturers.edit');
Route::put('/lecturers/{id}/update', [LecturerController::class, 'update'])->name('lecturers.update');
Route::delete('/lecturers/{id}/delete', [LecturerController::class, 'destroy'])->name('lecturers.destroy');

Route::post('/chatbot/ask', [ChatbotController::class, 'ask']);
Route::post('/speech-to-text', [VoiceController::class, 'speechToText']);
Route::post('/files/upload', [FileController::class, 'upload']);
Route::post('/ai/generate-image', [AIController::class, 'generateImage']);


