<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreProjectRequest;
use App\Http\Requests\UpdateProjectRequest;
use App\Models\Project;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    /**
     * GET /api/projects
     * Return paginated list of projects with task counts per status.
     */
    public function index(Request $request): JsonResponse
    {
        $projects = Project::query()
            // Bonus: total task count + count per status via sub-queries (single SQL query)
            ->withCount('tasks as task_count')
            ->withCount(['tasks as todo_count'        => fn ($q) => $q->where('status', 'todo')])
            ->withCount(['tasks as in_progress_count' => fn ($q) => $q->where('status', 'in_progress')])
            ->withCount(['tasks as done_count'        => fn ($q) => $q->where('status', 'done')])
            // Optional: filter by status ?status=active|archived
            ->when($request->query('status'), fn ($q, $status) => $q->where('status', $status))
            // Optional: search by name ?search=foo
            ->when($request->query('search'), fn ($q, $s) => $q->where('name', 'like', "%{$s}%"))
            ->latest()
            ->paginate($request->query('per_page', 10));

        return response()->json($projects);
    }

    /**
     * POST /api/projects
     * Create a new project.
     */
    public function store(StoreProjectRequest $request): JsonResponse
    {
        $project = Project::create($request->validated());

        return response()->json($project, 201);
    }

    /**
     * GET /api/projects/{project}
     * Return a single project with its tasks (filterable by status).
     */
    public function show(Request $request, Project $project): JsonResponse
    {
        // Eager-load tasks; optionally filter by ?status=todo|in_progress|done
        $project->load([
            'tasks' => function ($query) use ($request) {
                $query->ofStatus($request->query('status'))
                      ->ofPriority($request->query('priority'))
                      ->orderBy('created_at', 'desc');
            },
        ]);

        // Append task counts per status
        $project->loadCount([
            'tasks as task_count',
            'tasks as todo_count'        => fn ($q) => $q->where('status', 'todo'),
            'tasks as in_progress_count' => fn ($q) => $q->where('status', 'in_progress'),
            'tasks as done_count'        => fn ($q) => $q->where('status', 'done'),
        ]);

        return response()->json($project);
    }

    /**
     * PUT/PATCH /api/projects/{project}
     * Update an existing project.
     */
    public function update(UpdateProjectRequest $request, Project $project): JsonResponse
    {
        $project->update($request->validated());

        return response()->json($project);
    }

    /**
     * DELETE /api/projects/{project}
     * Delete a project (tasks cascade via DB foreign key).
     */
    public function destroy(Project $project): JsonResponse
    {
        $project->delete();

        return response()->json(['message' => 'Project deleted successfully.'], 200);
    }
}
