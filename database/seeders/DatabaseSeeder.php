<?php

namespace Database\Seeders;

use App\Models\Project;
use App\Models\Task;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database with sample projects and tasks.
     */
    public function run(): void
    {
        User::factory()->create([
            'name'  => 'Test User',
            'email' => 'test@example.com',
        ]);

        // Create 5 sample projects, each with 3–6 tasks
        Project::factory(5)->create()->each(function (Project $project) {
            Task::factory(rand(3, 6))->create(['project_id' => $project->id]);
        });
    }
}
