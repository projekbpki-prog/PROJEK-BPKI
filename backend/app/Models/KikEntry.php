<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'id_kik',
    'category',
    'sub_category',
    'name',
    'other_name',
    'status',
    'regency',
    'district',
    'village',
    'community',
    'latitude',
    'longitude',
    'distribution_scope',
    'description',
    'historical_background',
    'processing_and_features',
    'philosophical_meaning',
    'continuity_status',
    'related_to_gastronomy',
    'gastronomy_description',
    'related_to_umkm',
    'umkm_description',
    'cross_kik_relation',
    'defensive_protection_note',
    'visual_file',
    'supporting_document',
    'data_entry_person',
    'verifier',
    'truth_statement',
])]
class KikEntry extends Model
{
    protected function casts(): array
    {
        return [
            'related_to_gastronomy' => 'boolean',
            'related_to_umkm' => 'boolean',
            'truth_statement' => 'boolean',
        ];
    }
}
