<?php

namespace Database\Seeders;

use App\Models\Module;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Database\Seeder;

/**
 * Module Enrollment Seeder
 *
 * This seeder creates student enrollments in modules with realistic data:
 * - Each student is enrolled in 1-3 random modules
 * - Students have various statuses: enrolled, passed, or failed
 * - Realistic enrollment and completion dates
 * - Uses syncWithoutDetaching to avoid duplicates
 */
class ModuleEnrollmentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get all students (users with student role - user_role_id 3)
        $students = User::where("user_role_id", 3)->get();

        // Get all modules
        $modules = Module::all();

        if ($students->isEmpty() || $modules->isEmpty()) {
            $this->command->warn(
                "No students or modules found. Skipping enrollment seeder.",
            );
            return;
        }

        $this->command->info(
            "Enrolling {$students->count()} students in {$modules->count()} modules...",
        );

        // Enroll each student in random number of modules (1-3 modules)
        foreach ($students as $student) {
            // Randomly select 1-3 modules for this student
            $numModulesToEnroll = rand(1, 3);
            $randomModules = $modules->random($numModulesToEnroll);

            foreach ($randomModules as $module) {
                // Check if already enrolled using pivot
                $existingEnrollment = $module
                    ->students()
                    ->where("module_user_pivot.user_id", $student->id)
                    ->first();

                if ($existingEnrollment) {
                    $this->command->line(
                        "Skipping {$student->name} in {$module->module} (already enrolled)",
                    );
                    continue;
                }

                // Generate random enrollment date (within last 12 months / 365 days)
                $enrolledDate = Carbon::now()->subDays(rand(0, 365));

                // Determine if student should be graded (30% chance)
                $shouldBeGraded = rand(1, 10) <= 3;

                $completedDate = null;
                $status = "enrolled";

                if ($shouldBeGraded) {
                    // Student has been graded - set completed date and status (passed/failed)
                    $completedDate = $enrolledDate
                        ->copy()
                        ->addDays(rand(1, 10));

                    // Randomly set status to passed or failed
                    $status = rand(1, 2) === 1 ? "passed" : "failed";
                } else {
                    // Student is still enrolled - randomly set some to have completed work (awaiting grading)
                    if (rand(1, 10) <= 4) {
                        // Completed work but not yet graded - status stays "enrolled"
                        $completedDate = $enrolledDate
                            ->copy()
                            ->addDays(rand(5, 25));
                        // Status remains "enrolled" - they finished work but haven't been graded yet
                    }
                }

                // Attach student to module with pivot data using syncWithoutDetaching
                // This prevents duplicate entries and handles the unique constraint
                $module->students()->syncWithoutDetaching([
                    $student->id => [
                        "role" => "student",
                        "status" => $status,
                        "enrolled_date" => $enrolledDate,
                        "completed_date" => $completedDate,
                        "created_at" => Carbon::now(),
                        "updated_at" => Carbon::now(),
                    ],
                ]);

                $this->command->line(
                    "Enrolled {$student->name} in {$module->module} (Status: {$status})",
                );
            }
        }

        $this->command->info("Module enrollments seeded successfully!");
    }
}
