<?php

namespace Database\Factories;

use App\Models\Project;
use Illuminate\Database\Eloquent\Factories\Factory;

class TaskFactory extends Factory
{
    public function definition(): array
    {
        return [
            'project_id'  => Project::factory(), // auto-creates a project if not provided
            'title'       => $this->faker->sentence(4, false),
            'description' => $this->faker->optional()->paragraph(),
            'status'      => $this->faker->randomElement(['todo', 'in_progress', 'done']),
            'priority'    => $this->faker->randomElement(['low', 'medium', 'high']),
            'due_date'    => $this->faker->optional()->dateTimeBetween('now', '+30 days'),
        ];
    }
}
