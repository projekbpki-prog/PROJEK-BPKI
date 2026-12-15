<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'external_id',
    'event_type',
    'title',
    'description',
    'starts_at',
    'ends_at',
    'location',
    'delivery_model',
    'capacity',
    'registered_count',
    'remaining_quota',
    'attendee_count',
    'passed_count',
    'registration_status',
    'requirements',
    'is_published',
])]
class BimtekEvent extends Model
{
    protected function casts(): array
    {
        return [
            'starts_at' => 'datetime',
            'ends_at' => 'datetime',
            'is_published' => 'boolean',
        ];
    }
}
