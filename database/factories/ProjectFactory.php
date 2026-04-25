<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class ProjectFactory extends Factory
{
    public function definition(): array
    {
        return [
            'name'        => $this->faker->sentence(3, false),
            'description' => $this->faker->paragraph(),
            'status'      => $this->faker->randomElement(['active', 'archived']),
        ];
    }
}
