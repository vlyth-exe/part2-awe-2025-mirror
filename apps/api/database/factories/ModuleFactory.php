<?php

namespace Database\Factories;

use App\Models\Module;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Module>
 */
class ModuleFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     */
    protected $model = Module::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        // Generate dynamic module names: adjective + topic + level
        $adjectives = [
            "Advanced",
            "Fundamental",
            "Applied",
            "Practical",
            "Theoretical",
            "Modern",
            "Essential",
            "Core",
            "Professional",
            "Intermediate",
            "Introductory",
            "Comprehensive",
            "Specialized",
        ];

        $topics = [
            "Web Development",
            "Mobile App Development",
            "Database Systems",
            "Software Architecture",
            "Cloud Computing",
            "Machine Learning",
            "Cybersecurity",
            "API Design",
            "Data Structures",
            "Network Security",
            "Full-Stack Engineering",
            "DevOps",
            "UI/UX Design",
            "Object-Oriented Programming",
            "Backend Development",
            "Frontend Design",
            "Software Testing",
            "System Administration",
            "Data Analytics",
            "Algorithms",
            "Cloud Architecture",
            "Microservices",
            "Distributed Systems",
            "Blockchain",
        ];

        $levels = [
            "Development",
            "Engineering",
            "Design",
            "Architecture",
            "Programming",
            "Systems",
            "Applications",
            "Security",
            "Analytics",
            "Testing",
            "Deployment",
            "Management",
            "Optimization",
        ];

        // Generate module name
        $module = sprintf(
            "%s %s %s",
            fake()->randomElement($adjectives),
            fake()->randomElement($topics),
            fake()->randomElement($levels),
        );

        return [
            "module" => $module,
            "active" => fake()->boolean(80), // 80% chance of being active
            "created_at" => fake()->dateTimeBetween("-12 months", "now"), // Random date within last 12 months
        ];
    }

    /**
     * Indicate that the module should be active.
     */
    public function active(): static
    {
        return $this->state(
            fn(array $attributes) => [
                "active" => true,
            ],
        );
    }

    /**
     * Indicate that the module should be inactive.
     */
    public function inactive(): static
    {
        return $this->state(
            fn(array $attributes) => [
                "active" => false,
            ],
        );
    }
}
