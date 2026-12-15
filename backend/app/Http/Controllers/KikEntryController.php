<?php

namespace App\Http\Controllers;

use App\Models\KikEntry;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

final class KikEntryController extends Controller
{
    public function publicIndex(): JsonResponse
    {
        return response()->json([
            'data' => KikEntry::query()
                ->whereIn('status', ['Terverifikasi', 'Dipublikasikan'])
                ->latest()
                ->limit(500)
                ->get(),
        ]);
    }

    public function adminIndex(): JsonResponse
    {
        return response()->json([
            'data' => KikEntry::query()->latest()->limit(500)->get(),
        ]);
    }

    public function updateStatus(Request $request, KikEntry $entry): JsonResponse
    {
        $validated = $request->validate([
            'status' => ['required', Rule::in(['Draft', 'Terverifikasi', 'Dipublikasikan'])],
        ]);
        $entry->update($validated);

        return response()->json(['data' => $entry->refresh()]);
    }
}
