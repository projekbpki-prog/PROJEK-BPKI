<?php

use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\BimtekEventController;
use App\Http\Controllers\KikEntryController;
use App\Http\Controllers\SubmissionController;
use Illuminate\Support\Facades\Route;

Route::prefix('auth')->group(function (): void {
    Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:20,1');
    Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
});

Route::middleware('auth:sanctum')->group(function (): void {
    Route::get('/user', [AuthController::class, 'user']);
});

Route::post('/submissions', [SubmissionController::class, 'storeApplication'])->middleware('throttle:10,1');
Route::get('/submissions/track', [SubmissionController::class, 'track'])->middleware('throttle:30,1');
Route::post('/questions', [SubmissionController::class, 'storeQuestion'])->middleware('throttle:10,1');
Route::get('/bimtek-events', [BimtekEventController::class, 'publicIndex']);
Route::get('/kik', [KikEntryController::class, 'publicIndex']);

Route::middleware(['auth:sanctum', 'role:admin'])->prefix('admin')->group(function (): void {
    Route::get('/submissions', [SubmissionController::class, 'adminIndex']);
    Route::get('/submissions/export', [SubmissionController::class, 'exportRegister']);
    Route::patch('/submissions/{submission}', [SubmissionController::class, 'updateStatus']);
    Route::get('/submissions/{submission}/documents/{document}', [SubmissionController::class, 'downloadDocument'])
        ->name('admin.submissions.documents.show');
    Route::get('/questions', [SubmissionController::class, 'adminQuestions']);
    Route::patch('/questions/{submission}', [SubmissionController::class, 'updateQuestion']);

    Route::get('/bimtek-events', [BimtekEventController::class, 'adminIndex']);
    Route::post('/bimtek-events', [BimtekEventController::class, 'store']);
    Route::put('/bimtek-events/{event}', [BimtekEventController::class, 'update']);
    Route::delete('/bimtek-events/{event}', [BimtekEventController::class, 'destroy']);
    Route::get('/bimtek-participants', [BimtekEventController::class, 'adminParticipants']);
    Route::get('/bimtek-evaluations', [BimtekEventController::class, 'adminEvaluations']);

    Route::get('/kik', [KikEntryController::class, 'adminIndex']);
    Route::patch('/kik/{entry}', [KikEntryController::class, 'updateStatus']);
});
