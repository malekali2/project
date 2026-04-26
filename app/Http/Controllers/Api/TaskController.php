<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreTaskRequest;
use App\Http\Requests\UpdateTaskRequest;
use App\Models\Project;
use App\Models\Task;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TaskController extends Controller
{
    /**
     * GET /api/projects/{project}/tasks
     * Return paginated tasks for a project.
     * Supports: ?status=todo|in_progress|done  &  ?priority=low|medium|high
     */
    public function index(Request $request, Project $project): JsonResponse
    {
        $tasks = $project->tasks()
            ->ofStatus($request->query('status'))
            ->ofPriority($request->query('priority'))
            ->orderBy('created_at', 'desc')
            ->paginate($request->query('per_page', 10));

        return response()->json($tasks);
    }

    /**
     * POST /api/projects/{project}/tasks
     * Create a new task under the given project.
     */
    public function store(StoreTaskRequest $request, Project $project): JsonResponse
    {
        $task = $project->tasks()->create($request->validated());

        return response()->json($task, 201);
    }

    /**
     * GET /api/projects/{project}/tasks/{task}
     * Return a single task (scoped to the project for safety).
     */
    public function show(Project $project, Task $task): JsonResponse
    {
        // Ensure the task actually belongs to this project
        abort_if($task->project_id !== $project->id, 404, 'Task not found in this project.');

        return response()->json($task);
    }

    /**
     * PUT/PATCH /api/projects/{project}/tasks/{task}
     * Update a task — supports partial updates (PATCH-friendly).
     */
    public function update(UpdateTaskRequest $request, Project $project, Task $task): JsonResponse
    {
        abort_if($task->project_id !== $project->id, 404, 'Task not found in this project.');

        $task->update($request->validated());

        return response()->json($task);
    }

    /**
     * DELETE /api/projects/{project}/tasks/{task}
     * Delete a task.
     */
    public function destroy(Project $project, Task $task): JsonResponse
    {
        abort_if($task->project_id !== $project->id, 404, 'Task not found in this project.');

        $task->delete();

        return response()->json(['message' => 'Task deleted successfully.'], 200);
    }
}
