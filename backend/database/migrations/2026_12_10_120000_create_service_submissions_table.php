<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('service_submissions', function (Blueprint $table): void {
            $table->id();
            $table->string('reference', 40)->unique();
            $table->string('type', 30)->index();
            $table->string('status', 40)->index();
            $table->string('applicant');
            $table->string('email')->index();
            $table->string('phone', 50);
            $table->string('title')->nullable();
            $table->json('payload');
            $table->text('note')->nullable();
            $table->timestamps();
        });

        Schema::create('submission_status_histories', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('service_submission_id')->constrained()->cascadeOnDelete();
            $table->foreignId('changed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->string('status', 40);
            $table->text('note')->nullable();
            $table->timestamps();
        });

        Schema::create('submission_documents', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('service_submission_id')->constrained()->cascadeOnDelete();
            $table->string('original_name');
            $table->string('path', 1024);
            $table->string('mime_type', 100);
            $table->unsignedBigInteger('size');
            $table->timestamps();
        });

        Schema::create('bimtek_events', function (Blueprint $table): void {
            $table->id();
            $table->string('title');
            $table->text('description');
            $table->dateTime('starts_at');
            $table->dateTime('ends_at')->nullable();
            $table->string('location');
            $table->unsignedInteger('capacity')->nullable();
            $table->text('requirements')->nullable();
            $table->boolean('is_published')->default(false)->index();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('bimtek_events');
        Schema::dropIfExists('submission_documents');
        Schema::dropIfExists('submission_status_histories');
        Schema::dropIfExists('service_submissions');
    }
};
