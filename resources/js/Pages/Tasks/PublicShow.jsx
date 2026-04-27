import { Head, Link } from '@inertiajs/react';
import { Calendar, Flag, CheckCircle, Clock, CheckSquare, HardHat, ArrowRight } from 'lucide-react';

export default function PublicShow({ project, task }) {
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
        <>
            <Head title={`مهمة: ${task.title}`} />
            
            <div className="min-h-screen bg-gray-50 text-gray-900 font-sans" dir="rtl">
                {/* Navbar */}
                <nav className="bg-blue-900 text-white shadow-md border-b-4 border-yellow-500">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                        <Link href="/" className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm">
                                <HardHat className="w-7 h-7 text-blue-900" />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold tracking-tight">مالك للمقاولات</h1>
                                <p className="text-xs text-blue-200 tracking-wider">Malik Contracting</p>
                            </div>
                        </Link>

                        <Link
                            href="/"
                            className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm text-blue-900 bg-white hover:bg-gray-100 transition-colors shadow-sm"
                        >
                            العودة للرئيسية
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </nav>

                {/* Content */}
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
                                    <span className="font-bold text-gray-900">
                                        {project.name}
                                    </span>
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

                {/* Footer */}
                <footer className="bg-gray-900 text-gray-400 py-8 text-center border-t border-gray-800 mt-12">
                    <p>© {new Date().getFullYear()} مالك للمقاولات. جميع الحقوق محفوظة.</p>
                </footer>
            </div>
        </>
    );
}
