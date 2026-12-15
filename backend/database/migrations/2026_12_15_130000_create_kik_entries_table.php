<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('kik_entries', function (Blueprint $table): void {
            $table->id();
            $table->string('id_kik', 40)->unique();
            $table->string('category');
            $table->string('sub_category');
            $table->string('name');
            $table->string('other_name')->nullable();
            $table->string('status', 30)->index();
            $table->string('regency');
            $table->string('district');
            $table->string('village');
            $table->string('community');
            $table->string('latitude', 30)->nullable();
            $table->string('longitude', 30)->nullable();
            $table->string('distribution_scope');
            $table->text('description');
            $table->text('historical_background')->nullable();
            $table->text('processing_and_features')->nullable();
            $table->text('philosophical_meaning')->nullable();
            $table->string('continuity_status');
            $table->boolean('related_to_gastronomy')->default(false);
            $table->text('gastronomy_description')->nullable();
            $table->boolean('related_to_umkm')->default(false);
            $table->text('umkm_description')->nullable();
            $table->text('cross_kik_relation')->nullable();
            $table->text('defensive_protection_note')->nullable();
            $table->string('visual_file', 1024);
            $table->string('supporting_document', 1024)->nullable();
            $table->string('data_entry_person');
            $table->string('verifier');
            $table->boolean('truth_statement')->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('kik_entries');
    }
};
