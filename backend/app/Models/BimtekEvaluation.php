<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'evaluation_id',
    'participant_registration_id',
    'participant_name',
    'clarity_score',
    'relevance_score',
    'understanding_score',
    'case_example_score',
    'speaker_score',
    'consultation_score',
    'facility_score',
    'average_score',
    'follow_up_plan',
    'advanced_support_needed',
    'feedback',
])]
class BimtekEvaluation extends Model
{
    protected function casts(): array
    {
        return [
            'clarity_score' => 'decimal:2',
            'relevance_score' => 'decimal:2',
            'understanding_score' => 'decimal:2',
            'case_example_score' => 'decimal:2',
            'speaker_score' => 'decimal:2',
            'consultation_score' => 'decimal:2',
            'facility_score' => 'decimal:2',
            'average_score' => 'decimal:2',
        ];
    }
}
