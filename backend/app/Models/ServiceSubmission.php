<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['reference', 'type', 'status', 'applicant', 'email', 'phone', 'title', 'payload', 'note'])]
class ServiceSubmission extends Model
{
    protected function casts(): array
    {
        return [
            'payload' => 'array',
        ];
    }

    public function history(): HasMany
    {
        return $this->hasMany(SubmissionStatusHistory::class)->latest();
    }

    public function documents(): HasMany
    {
        return $this->hasMany(SubmissionDocument::class);
    }
}
