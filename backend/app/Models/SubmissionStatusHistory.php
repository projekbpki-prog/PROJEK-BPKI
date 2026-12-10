<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['service_submission_id', 'changed_by', 'status', 'note'])]
class SubmissionStatusHistory extends Model
{
    public function submission(): BelongsTo
    {
        return $this->belongsTo(ServiceSubmission::class, 'service_submission_id');
    }

    public function changedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'changed_by');
    }
}
