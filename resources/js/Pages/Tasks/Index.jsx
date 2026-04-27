import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, usePage, router } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import Modal from '@/Components/Modal';
import DangerButton from '@/Components/DangerButton';
import SecondaryButton from '@/Components/SecondaryButton';
import PrimaryButton from '@/Components/PrimaryButton';
import TaskForm from './TaskForm';
import Toast from '@/Components/Toast';
import { Edit, Trash2, ArrowRight, Loader2, ListTodo, CalendarClock, Flag, Eye } from 'lucide-react';

export default function Index({ project, tasks, filters }) {
    const { flash } = usePage().props;
    const [toast, setToast] = useState(null);
    const [statusFilter, setStatusFilter] = useState(filters.status || '');
    
    // Modals state
    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [taskToDelete, setTaskToDelete] = useState(null);
    
    const { delete: destroy, processing: isDeleting } = useForm();

    useEffect(() => {
        if (flash?.success) {
            setToast({ message: flash.success, type: 'success' });
            setTimeout(() => setToast(null), 3500);
        }
    }, [flash]);

    // Handle filtering by status
    useEffect(() => {
        if (statusFilter !== (filters.status || '')) {
            router.get(
                route('projects.tasks.index', project.id),
                { status: statusFilter },
                { preserveState: true, replace: true }
            );
        }
    }, [statusFilter]);

    const handleDelete = () => {
        if (!taskToDelete) return;
        
        destroy(route('projects.tasks.destroy', [project.id, taskToDelete.id]), {
            preserveScroll: true,
            onSuccess: () => {
                setIsDeleteModalOpen(false);
                setTaskToDelete(null);
            },
        });
    };

    const openEditModal = (task) => {
        setEditingTask(task);
        setIsFormModalOpen(true);
    };

    const openCreateModal = () => {
        setEditingTask(null);
        setIsFormModalOpen(true);
    };

    const confirmDelete = (task) => {
        setTaskToDelete(task);
        setIsDeleteModalOpen(true);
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
            done: 'منجزة',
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
        <AuthenticatedLayout
            header={
                <div className="flex items-center gap-4" dir="rtl">
                    <Link href={route('projects.index')} className="text-gray-500 hover:text-blue-900 transition-colors bg-white p-2 rounded-lg border border-gray-200">
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                    <h2 className="font-semibold text-xl text-blue-900 leading-tight">
                        مهام مشروع: {project.name}
                    </h2>
                </div>
            }
        >
            <Head title={`مهام ${project.name}`} />

            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

            <div className="py-12" dir="rtl">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    
                    {/* Toolbar */}
                    <div className="mb-6 flex flex-wrap justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100 gap-4">
                        <div className="flex items-center gap-4">
                            <select
                                className="rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm text-black"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="" className="text-black">كل الحالات</option>
                                <option value="todo" className="text-black">قيد الانتظار</option>
                                <option value="in_progress" className="text-black">جاري العمل</option>
                                <option value="done" className="text-black">منجزة</option>
                            </select>
                        </div>
                        
                        <PrimaryButton className="bg-blue-900 hover:bg-blue-800" onClick={openCreateModal}>
                            إضافة مهمة
                        </PrimaryButton>
                    </div>

                    {/* Content */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        {tasks.length === 0 ? (
                            <div className="p-16 text-center flex flex-col items-center">
                                <ListTodo className="w-16 h-16 text-gray-200 mb-4" />
                                <p className="text-gray-500 text-lg mb-6">لا توجد مهام حالياً</p>
                                <PrimaryButton className="bg-blue-900" onClick={openCreateModal}>إنشاء أول مهمة</PrimaryButton>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 text-right">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th scope="col" className="px-6 py-4 text-sm font-bold text-gray-900 w-1/2">المهمة</th>
                                            <th scope="col" className="px-6 py-4 text-sm font-bold text-gray-900">الحالة</th>
                                            <th scope="col" className="px-6 py-4 text-sm font-bold text-gray-900">الأولوية</th>
                                            <th scope="col" className="px-6 py-4 text-sm font-bold text-gray-900">الاستحقاق</th>
                                            <th scope="col" className="px-6 py-4"><span className="sr-only">إجراءات</span></th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-100">
                                        {tasks.map((task) => (
                                            <tr key={task.id} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="text-sm font-bold text-gray-900">{task.title}</div>
                                                    {task.description && (
                                                        <div className="text-sm text-gray-500 line-clamp-1 mt-1">{task.description}</div>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    {getStatusBadge(task.status)}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    {getPriorityBadge(task.priority)}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {task.due_date ? new Date(task.due_date).toLocaleDateString('ar-EG') : '-'}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-left text-sm font-medium">
                                                    <div className="flex justify-end gap-2">
                                                        <Link
                                                            href={route('projects.tasks.show', [project.id, task.id])}
                                                            className="p-2 text-gray-400 hover:text-green-600 transition-colors rounded-lg hover:bg-green-50"
                                                            title="عرض التفاصيل"
                                                        >
                                                            <Eye className="w-4 h-4" />
                                                        </Link>
                                                        <button onClick={() => openEditModal(task)} className="p-2 text-gray-400 hover:text-blue-600 transition-colors rounded-lg hover:bg-blue-50" title="تعديل">
                                                            <Edit className="w-4 h-4" />
                                                        </button>
                                                        <button onClick={() => confirmDelete(task)} className="p-2 text-gray-400 hover:text-red-600 transition-colors rounded-lg hover:bg-red-50" title="حذف">
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Create/Edit Modal */}
            <Modal show={isFormModalOpen} onClose={() => setIsFormModalOpen(false)}>
                <TaskForm 
                    projectId={project.id}
                    task={editingTask} 
                    onClose={() => setIsFormModalOpen(false)}
                />
            </Modal>

            {/* Delete Confirmation Modal */}
            <Modal show={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} maxWidth="sm">
                <div className="p-6 text-center" dir="rtl">
                    <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
                        <Trash2 className="w-8 h-8 text-red-600" />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 mb-2">حذف المهمة</h2>
                    <p className="text-sm text-gray-500 mb-8">
                        هل أنت متأكد من حذف مهمة "{taskToDelete?.title}"؟ لا يمكن التراجع عن هذا الإجراء.
                    </p>
                    <div className="flex justify-center gap-4">
                        <SecondaryButton onClick={() => setIsDeleteModalOpen(false)}>إلغاء</SecondaryButton>
                        <DangerButton onClick={handleDelete} disabled={isDeleting}>
                            {isDeleting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'نعم، احذف المهمة'}
                        </DangerButton>
                    </div>
                </div>
            </Modal>
        </AuthenticatedLayout>
    );
}
