<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'registration_id',
    'event_type',
    'event_external_id',
    'training_topic',
    'certificate_name',
    'nik',
    'gender',
    'phone',
    'email',
    'region',
    'participant_category',
    'organization',
    'business_sector',
    'nib_status',
    'existing_ip_status',
    'registration_status',
    'attendance_status',
    'pre_test',
    'post_test',
    'score_gain',
    'questionnaire_status',
    'minimum_score',
    'pass_status',
    'certificate_number',
])]
class BimtekParticipant extends Model
{
    protected function casts(): array
    {
        return [
            'pre_test' => 'decimal:2',
            'post_test' => 'decimal:2',
            'score_gain' => 'decimal:2',
            'minimum_score' => 'decimal:2',
        ];
    }
}
