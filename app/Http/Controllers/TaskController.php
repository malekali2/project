<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreTaskRequest;
use App\Http\Requests\UpdateTaskRequest;
use App\Models\Project;
use App\Models\Task;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TaskController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request, Project $project)
    {
        $tasks = $project->tasks()
            ->when($request->query('status'), fn ($q, $status) => $q->where('status', $status))
            ->orderBy('created_at', 'desc')
            ->get();

        return Inertia::render('Tasks/Index', [
            'project' => [
                'id' => $project->id,
                'name' => $project->name,
            ],
            'tasks' => $tasks,
            'filters' => $request->only(['status']),
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(Project $project, Task $task)
    {
        abort_if($task->project_id !== $project->id, 404);

        return Inertia::render('Tasks/Show', [
            'project' => [
                'id' => $project->id,
                'name' => $project->name,
            ],
            'task' => $task,
        ]);
    }

    /**
     * Display the specified resource for guests (Public).
     */
    public function publicShow(Task $task)
    {
        $task->load('project');

        return Inertia::render('Tasks/PublicShow', [
            'task' => $task,
            'project' => [
                'id' => $task->project->id,
                'name' => $task->project->name,
            ],
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreTaskRequest $request, Project $project)
    {
        $project->tasks()->create($request->validated());

        return redirect()->back()->with('success', 'تم إنشاء المهمة بنجاح');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateTaskRequest $request, Project $project, Task $task)
    {
        abort_if($task->project_id !== $project->id, 404);

        $task->update($request->validated());

        return redirect()->back()->with('success', 'تم تحديث المهمة بنجاح');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Project $project, Task $task)
    {
        abort_if($task->project_id !== $project->id, 404);

        $task->delete();

        return redirect()->back()->with('success', 'تم حذف المهمة بنجاح');
    }
}
