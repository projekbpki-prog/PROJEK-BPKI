<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('bimtek_events', function (Blueprint $table): void {
            $table->string('external_id', 40)->nullable()->unique()->after('id');
            $table->string('event_type', 30)->nullable()->after('title');
            $table->string('delivery_model', 100)->nullable()->after('location');
            $table->unsignedInteger('registered_count')->default(0)->after('capacity');
            $table->unsignedInteger('remaining_quota')->default(0)->after('registered_count');
            $table->unsignedInteger('attendee_count')->default(0)->after('remaining_quota');
            $table->unsignedInteger('passed_count')->default(0)->after('attendee_count');
            $table->string('registration_status', 30)->nullable()->after('passed_count');
        });

        Schema::create('bimtek_participants', function (Blueprint $table): void {
            $table->id();
            $table->string('registration_id', 40)->unique();
            $table->string('event_type', 30);
            $table->string('event_external_id', 40);
            $table->string('training_topic');
            $table->string('certificate_name');
            $table->string('nik', 16);
            $table->string('gender', 30);
            $table->string('phone', 50);
            $table->string('email');
            $table->string('region');
            $table->string('participant_category');
            $table->string('organization')->nullable();
            $table->string('business_sector')->nullable();
            $table->string('nib_status')->nullable();
            $table->string('existing_ip_status')->nullable();
            $table->string('registration_status', 30);
            $table->string('attendance_status', 30);
            $table->decimal('pre_test', 5, 2)->nullable();
            $table->decimal('post_test', 5, 2)->nullable();
            $table->decimal('score_gain', 6, 2)->nullable();
            $table->string('questionnaire_status', 30);
            $table->decimal('minimum_score', 5, 2)->nullable();
            $table->string('pass_status', 50);
            $table->string('certificate_number', 80)->nullable();
            $table->timestamps();
        });

        Schema::create('bimtek_evaluations', function (Blueprint $table): void {
            $table->id();
            $table->string('evaluation_id', 40)->unique();
            $table->string('participant_registration_id', 40)->unique();
            $table->string('participant_name');
            $table->decimal('clarity_score', 4, 2);
            $table->decimal('relevance_score', 4, 2);
            $table->decimal('understanding_score', 4, 2);
            $table->decimal('case_example_score', 4, 2);
            $table->decimal('speaker_score', 4, 2);
            $table->decimal('consultation_score', 4, 2);
            $table->decimal('facility_score', 4, 2);
            $table->decimal('average_score', 4, 2);
            $table->text('follow_up_plan');
            $table->text('advanced_support_needed');
            $table->text('feedback')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('bimtek_evaluations');
        Schema::dropIfExists('bimtek_participants');
        Schema::table('bimtek_events', function (Blueprint $table): void {
            $table->dropUnique(['external_id']);
            $table->dropColumn([
                'external_id',
                'event_type',
                'delivery_model',
                'registered_count',
                'remaining_quota',
                'attendee_count',
                'passed_count',
                'registration_status',
            ]);
        });
    }
};
