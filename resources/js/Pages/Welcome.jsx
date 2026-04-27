import { Head, Link } from '@inertiajs/react';
import { HardHat, LogIn, UserPlus, Building, Briefcase, CheckSquare, BarChart, ListTodo, X, Eye } from 'lucide-react';
import { useState } from 'react';
import Modal from '@/Components/Modal';

export default function Welcome({ auth, publicProjects }) {
    // State for the read-only tasks modal
    const [isTasksModalOpen, setIsTasksModalOpen] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);

    // Calculate global stats
    const totalProjects = publicProjects.length;
    const pendingTasks = publicProjects.reduce((acc, project) => {
        return acc + project.tasks.filter(t => t.status !== 'done').length;
    }, 0);

    const openTasksModal = (project) => {
        setSelectedProject(project);
        setIsTasksModalOpen(true);
    };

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
        return (
            <span className={`px-2.5 py-1 rounded-md text-xs font-semibold ${styles[status]}`}>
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
            <span className={`px-2 py-0.5 rounded border text-xs font-medium ${styles[priority]}`}>
                {labels[priority]}
            </span>
        );
    };

    return (
        <>
            <Head title="مالك للمقاولات | Malik Contracting" />

            <div className="min-h-screen bg-slate-950 text-white font-sans" dir="rtl">
                {/* Navbar */}
                <nav className="bg-indigo-950 border-b border-purple-900 text-white shadow-md">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm">
                                <HardHat className="w-7 h-7 text-blue-900" />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold tracking-tight">مالك للمقاولات</h1>
                                <p className="text-xs text-blue-200 tracking-wider">Malik Contracting</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            {auth.user ? (
                                <>
                                    <Link
                                        href={route('projects.index')}
                                        className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm text-white bg-indigo-600 hover:bg-indigo-500 transition-colors shadow-sm"
                                    >
                                        <BarChart className="w-4 h-4" />
                                        الصفحه الرئسيه
                                    </Link>
                                    <Link
                                        href="#"
                                        className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm text-white bg-fuchsia-600 hover:bg-fuchsia-500 transition-colors shadow-sm"
                                    >
                                        <ListTodo className="w-4 h-4" />
                                        المهام
                                    </Link>
                                </>
                            ) : (
                                <>
                                    <Link
                                        href={route('login')}
                                        className="flex items-center gap-2 px-4 py-2 font-medium text-sm text-white hover:text-blue-200 transition-colors"
                                    >
                                        <LogIn className="w-4 h-4" />
                                        تسجيل الدخول
                                    </Link>
                                    <Link
                                        href={route('register')}
                                        className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm text-blue-900 bg-yellow-500 hover:bg-yellow-400 transition-colors shadow-sm"
                                    >
                                        <UserPlus className="w-4 h-4" />
                                        إنشاء حساب
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </nav>

                {/* Hero Section */}
                <div className="bg-slate-900 text-white py-16 border-b-4 border-fuchsia-600">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">نبني المستقبل بثقة وأمان</h2>
                        <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10">
                            منصة إدارة المشاريع الهندسية الخاصة بشركة مالك للمقاولات. نظام متكامل لمتابعة الإنجاز وضمان الجودة.
                        </p>

                        {/* Stats Row */}
                        <div className="flex flex-wrap justify-center gap-8 mt-8">
                            <div className="bg-blue-900/50 backdrop-blur-sm px-8 py-6 rounded-xl border border-blue-700 w-48">
                                <Building className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
                                <div className="text-3xl font-bold mb-1">{totalProjects}</div>
                                <div className="text-sm text-blue-200">إجمالي المشاريع</div>
                            </div>
                            <div className="bg-blue-900/50 backdrop-blur-sm px-8 py-6 rounded-xl border border-blue-700 w-48">
                                <CheckSquare className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
                                <div className="text-3xl font-bold mb-1">{pendingTasks}</div>
                                <div className="text-sm text-blue-200">المهام المعلقة</div>
                            </div>
                        </div>
                    </div>
                </div>


                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className="flex items-center gap-3 mb-8">
                        <Briefcase className="w-6 h-6 text-blue-900" />
                        <h3 className="text-2xl font-bold text-white">المشاريع الحالية</h3>
                    </div>

                    {publicProjects.length === 0 ? (
                        <div className="text-center py-16 bg-white rounded-xl border border-gray-200 shadow-sm">
                            <Building className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                            <p className="text-gray-500 text-lg">لا توجد بيانات حالياً</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {publicProjects.map(project => {
                                const total = project.tasks.length;
                                const completed = project.tasks.filter(t => t.status === 'done').length;

                                return (
                                    <div key={project.id} className="bg-slate-900 rounded-xl border border-purple-900 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col">
                                        <div className="h-2 bg-fuchsia-600 w-full" />
                                        <div className="p-6 flex-1 flex flex-col">
                                            <div className="flex justify-between items-start mb-4">
                                                <h4 className="text-lg font-bold text-white line-clamp-1">{project.name}</h4>
                                                <span className={`px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap ${project.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                                                    }`}>
                                                    {project.status === 'active' ? 'نشط' : 'مؤرشف'}
                                                </span>
                                            </div>

                                            <p className="text-slate-300 text-sm mb-6 flex-1 line-clamp-2">
                                                {project.description || 'لا يوجد وصف للمشروع.'}
                                            </p>

                                            <div className="flex items-center gap-2 mb-6 bg-indigo-950 p-3 rounded-lg border border-purple-900">
                                                <ListTodo className="w-5 h-5 text-cyan-400" />
                                                <span className="text-sm font-medium text-slate-300">المهام الكلية:</span>
                                                <span className="text-lg font-bold text-blue-900 mr-auto">{total}</span>
                                            </div>

                                            <div className="border-t border-purple-900 pt-4 flex items-center justify-between">
                                                <div className="flex items-center gap-2 text-sm text-slate-300">
                                                    <CheckSquare className="w-4 h-4 text-cyan-400" />
                                                    <span>{completed} من أصل {total} منجزة</span>
                                                </div>

                                                <button
                                                    onClick={() => openTasksModal(project)}
                                                    className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                                                >
                                                    عرض المهام
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </main>


                <footer className="bg-gray-900 text-gray-400 py-8 text-center border-t border-gray-800 mt-12">
                    <p>© {new Date().getFullYear()} مالك للمقاولات. جميع الحقوق محفوظة.</p>
                </footer>


                <Modal show={isTasksModalOpen} onClose={() => setIsTasksModalOpen(false)} maxWidth="2xl">
                    {selectedProject && (
                        <div className="p-6" dir="rtl">
                            <div className="flex justify-between items-center mb-6 pb-4 border-b">
                                <h2 className="text-xl font-bold text-gray-900">
                                    مهام مشروع: {selectedProject.name}
                                </h2>
                                <button onClick={() => setIsTasksModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            {selectedProject.tasks.length === 0 ? (
                                <div className="text-center py-12">
                                    <ListTodo className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                                    <p className="text-gray-500">لا توجد مهام حالياً</p>
                                </div>
                            ) : (
                                <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                                    {selectedProject.tasks.map(task => (
                                        <div key={task.id} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                                            <div className="flex justify-between items-start mb-2">
                                                <div className="flex items-center gap-3">
                                                    <h4 className="font-bold text-gray-900">{task.title}</h4>
                                                    <Link
                                                        href={route('public.tasks.show', task.id)}
                                                        className="text-gray-400 hover:text-blue-700 transition-colors bg-white p-1.5 rounded-md border border-gray-200 shadow-sm"
                                                        title="عرض التفاصيل"
                                                    >
                                                        <Eye className="w-4 h-4" />
                                                    </Link>
                                                </div>
                                                <div className="flex gap-2">
                                                    {getStatusBadge(task.status)}
                                                    {getPriorityBadge(task.priority)}
                                                </div>
                                            </div>
                                            {task.description && (
                                                <p className="text-sm text-gray-600">{task.description}</p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </Modal>
            </div>
        </>
    );
}
