import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Calendar, Flag, CheckCircle, Clock, CheckSquare } from 'lucide-react';

export default function Show({ project, task }) {
    const getStatusBadge = (status) => {
        const styles = {
            todo: 'bg-gray-100 text-gray-800',
            in_progress: 'bg-blue-100 text-blue-800',
            done: 'bg-green-100 text-green-800',
        };
        const labels = {
            todo: 'قيد الانتظار',
            in_progress: 'جاري العمل',
            done: 'مكتمل',
        };
        const icons = {
            todo: Clock,
            in_progress: CheckSquare,
            done: CheckCircle,
        };
        
        const Icon = icons[status];

        return (
            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-semibold ${styles[status]}`}>
                <Icon className="w-4 h-4" />
                {labels[status]}
            </span>
        );
    };

    const getPriorityBadge = (priority) => {
        const styles = {
            low: 'bg-gray-100 text-gray-800 border-gray-200',
            medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
            high: 'bg-red-100 text-red-800 border-red-200',
        };
        const labels = {
            low: 'منخفضة',
            medium: 'متوسطة',
            high: 'عالية',
        };
        return (
            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded border text-sm font-medium ${styles[priority]}`}>
                <Flag className="w-4 h-4" />
                أولوية {labels[priority]}
            </span>
        );
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center gap-4" dir="rtl">
                    <Link href={route('projects.tasks.index', project.id)} className="text-gray-500 hover:text-blue-900 transition-colors bg-white p-2 rounded-lg border border-gray-200">
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                    <h2 className="font-semibold text-xl text-blue-900 leading-tight">
                        تفاصيل المهمة
                    </h2>
                </div>
            }
        >
            <Head title={`مهمة: ${task.title}`} />

            <div className="py-12" dir="rtl">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm rounded-xl border border-gray-200">
                        {/* Header Section */}
                        <div className="p-8 border-b border-gray-100">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                                <h1 className="text-3xl font-bold text-gray-900">
                                    {task.title}
                                </h1>
                                <div className="flex items-center gap-3">
                                    {getStatusBadge(task.status)}
                                    {getPriorityBadge(task.priority)}
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                <span>تابعة لمشروع:</span>
                                <Link 
                                    href={route('projects.tasks.index', project.id)}
                                    className="font-bold text-blue-700 hover:text-blue-900 transition-colors"
                                >
                                    {project.name}
                                </Link>
                            </div>
                        </div>

                        {/* Details Section */}
                        <div className="p-8 bg-gray-50/50">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">وصف المهمة</h3>
                            <div className="bg-white p-6 rounded-lg border border-gray-100 min-h-[150px]">
                                {task.description ? (
                                    <p className="text-gray-700 whitespace-pre-wrap leading-relaxed text-base">
                                        {task.description}
                                    </p>
                                ) : (
                                    <p className="text-gray-400 italic">لا يوجد وصف مضاف لهذه المهمة.</p>
                                )}
                            </div>

                            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-white p-5 rounded-lg border border-gray-100 flex items-center gap-4">
                                    <div className="bg-blue-50 p-3 rounded-full">
                                        <Calendar className="w-6 h-6 text-blue-700" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">تاريخ الاستحقاق</p>
                                        <p className="font-bold text-gray-900">
                                            {task.due_date ? new Date(task.due_date).toLocaleDateString('ar-EG', {
                                                weekday: 'long',
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            }) : 'غير محدد'}
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-white p-5 rounded-lg border border-gray-100 flex items-center gap-4">
                                    <div className="bg-blue-50 p-3 rounded-full">
                                        <Clock className="w-6 h-6 text-blue-700" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">تاريخ الإنشاء</p>
                                        <p className="font-bold text-gray-900">
                                            {new Date(task.created_at).toLocaleDateString('ar-EG', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            })}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
