<?php

namespace Database\Seeders;

use App\Models\Module;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Database\Seeder;

/**
 * Module Teacher Seeder
 *
 * This seeder assigns teachers to modules with realistic data:
 * - Each teacher is assigned to 1-3 random modules
 * - Uses syncWithoutDetaching to avoid duplicate assignments
 * - Generates realistic assignment dates (within last 30 days)
 * - Supports re-running without creating duplicates
 */
class ModuleTeacherSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get all teachers (user_role_id 2 = teacher)
        $teachers = User::where("user_role_id", 2)->get();

        // Get all modules
        $modules = Module::all();

        if ($teachers->isEmpty() || $modules->isEmpty()) {
            $this->command->warn(
                "No teachers or modules found. Skipping teacher assignment seeder.",
            );
            return;
        }

        $this->command->info(
            "Assigning {$teachers->count()} teachers to {$modules->count()} modules...",
        );

        // Assign each teacher to random number of modules (1-3 modules)
        foreach ($teachers as $teacher) {
            // Randomly select 1-3 modules for this teacher
            $numModulesToAssign = rand(1, 3);
            $randomModules = $modules->random($numModulesToAssign);

            foreach ($randomModules as $module) {
                // Check if already assigned using pivot table
                $existingAssignment = $module
                    ->teachers()
                    ->where("module_user_pivot.user_id", $teacher->id)
                    ->first();

                if ($existingAssignment) {
                    $this->command->line(
                        "Skipping {$teacher->name} for {$module->module} (already assigned)",
                    );
                    continue;
                }

                // Attach teacher to module with pivot data
                // Using syncWithoutDetaching prevents duplicate entries
                // and doesn't detach existing relationships
                $module->teachers()->syncWithoutDetaching([
                    $teacher->id => [
                        "role" => "teacher",
                        "created_at" => Carbon::now()->subDays(rand(0, 365)),
                        "updated_at" => Carbon::now(),
                    ],
                ]);

                $this->command->line(
                    "Assigned {$teacher->name} to {$module->module}",
                );
            }
        }

        $this->command->info("Module teacher assignments seeded successfully!");
    }
}
