<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Task extends Model
{
    use HasFactory;

    protected $fillable = [
        'project_id',
        'title',
        'description',
        'status',
        'priority',
        'due_date',
    ];

    protected $casts = [
        // Cast due_date to Carbon date object automatically
        'due_date' => 'date',
    ];

    /**
     * A task belongs to a single project.
     */
    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class);
    }

    /*
    |--------------------------------------------------------------------------
    | Scopes — reusable query filters for the API
    |--------------------------------------------------------------------------
    */

    /**
     * Filter tasks by status: ?status=todo|in_progress|done
     */
    public function scopeOfStatus($query, ?string $status)
    {
        if ($status) {
            $query->where('status', $status);
        }
        return $query;
    }

    /**
     * Filter tasks by priority: ?priority=low|medium|high
     */
    public function scopeOfPriority($query, ?string $priority)
    {
        if ($priority) {
            $query->where('priority', $priority);
        }
        return $query;
    }
}
