<?php

namespace Database\Seeders;

use App\Models\Module;
use Illuminate\Database\Seeder;

class ModuleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create known modules (for consistent testing)
        $knownModules = [
            "Web Application Technology",
            "Object Orientated Programming",
            "Developing Mobile Applications",
            "Advanced Web Engineering",
        ];

        foreach ($knownModules as $module) {
            Module::firstOrCreate(["module" => $module], ["module" => $module]);
        }

        // Create additional random modules using factory
        // This generates realistic test data for scalability testing
        Module::factory()
            ->count(6) // Create 6 additional random modules
            ->create();
    }
}
