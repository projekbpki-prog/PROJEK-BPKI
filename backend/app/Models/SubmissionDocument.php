<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['service_submission_id', 'original_name', 'path', 'mime_type', 'size'])]
class SubmissionDocument extends Model
{
    public function submission(): BelongsTo
    {
        return $this->belongsTo(ServiceSubmission::class, 'service_submission_id');
    }
}
