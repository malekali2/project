import { motion } from 'framer-motion';
import { CheckCircle2, CircleDashed, PlayCircle, Clock } from 'lucide-react';

export default function TaskItem({ task, index }) {
    const statusConfig = {
        todo: {
            icon: CircleDashed,
            color: 'text-slate-400',
            bg: 'bg-slate-800/50',
            border: 'border-slate-700/50',
            glow: '',
        },
        in_progress: {
            icon: PlayCircle,
            color: 'text-blue-400',
            bg: 'bg-blue-900/20',
            border: 'border-blue-500/30',
            glow: 'shadow-[0_0_15px_rgba(59,130,246,0.3)]',
        },
        done: {
            icon: CheckCircle2,
            color: 'text-emerald-400',
            bg: 'bg-emerald-900/20',
            border: 'border-emerald-500/30',
            glow: 'shadow-[0_0_15px_rgba(16,185,129,0.3)]',
        },
    };

    const config = statusConfig[task.status] || statusConfig.todo;
    const Icon = config.icon;

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="relative pl-8 pb-6 last:pb-0"
        >
            {/* Timeline connector */}
            <div className="absolute left-[11px] top-8 bottom-0 w-px bg-slate-700/50 last:hidden" />

            <div className={`relative flex items-start gap-4 p-4 rounded-xl border backdrop-blur-md transition-all duration-300 hover:bg-white/[0.03] ${config.bg} ${config.border} ${config.glow}`}>
                {/* Node icon */}
                <div className={`absolute -left-[45px] top-5 bg-slate-950 rounded-full p-1 border ${config.border}`}>
                    <Icon className={`w-5 h-5 ${config.color}`} />
                </div>

                <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                        <h4 className="text-slate-200 font-medium text-sm">
                            {task.title}
                        </h4>
                        <span className={`text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full border ${config.border} ${config.color} bg-slate-950/50`}>
                            {task.status.replace('_', ' ')}
                        </span>
                    </div>
                    
                    {task.description && (
                        <p className="text-slate-400 text-xs line-clamp-2 leading-relaxed mb-3">
                            {task.description}
                        </p>
                    )}

                    <div className="flex items-center gap-4 text-slate-500 text-xs font-medium">
                        <div className="flex items-center gap-1.5 bg-slate-900/50 px-2 py-1 rounded-md border border-slate-800">
                            <span className="w-2 h-2 rounded-full" style={{
                                backgroundColor: task.priority === 'high' ? '#ef4444' : task.priority === 'medium' ? '#eab308' : '#3b82f6'
                            }} />
                            <span className="capitalize">{task.priority} Priority</span>
                        </div>
                        {task.due_date && (
                            <div className="flex items-center gap-1.5 bg-slate-900/50 px-2 py-1 rounded-md border border-slate-800">
                                <Clock className="w-3.5 h-3.5 text-slate-400" />
                                <span>{new Date(task.due_date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
