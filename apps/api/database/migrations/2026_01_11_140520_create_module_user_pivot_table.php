<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create("module_user_pivot", function (Blueprint $table) {
            $table->id();

            // Foreign Keys
            $table
                ->foreignId("module_id")
                ->constrained("modules")
                ->onDelete("cascade");
            $table
                ->foreignId("user_id")
                ->constrained("users")
                ->onDelete("cascade");

            // Additional Columns
            $table->enum("role", ["student", "teacher"])->default("student");
            $table
                ->enum("status", ["enrolled", "passed", "failed"])
                ->default("enrolled");

            //timestamps
            $table->timestamp("enrolled_date")->nullable();
            $table->timestamp("completed_date")->nullable();

            $table->timestamps();

            // Unique Constraint
            $table->unique(["module_id", "user_id"]);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists("module_user_pivot");
    }
};
