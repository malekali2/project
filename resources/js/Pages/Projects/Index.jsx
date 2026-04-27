import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import Modal from '@/Components/Modal';
import DangerButton from '@/Components/DangerButton';
import SecondaryButton from '@/Components/SecondaryButton';
import PrimaryButton from '@/Components/PrimaryButton';
import ProjectForm from './ProjectForm';
import Toast from '@/Components/Toast';
import { Building, Edit, Trash2, ArrowLeft, Loader2, ListTodo } from 'lucide-react';

export default function Index({ projects }) {
    const { flash } = usePage().props;
    const [toast, setToast] = useState(null);
    
    // Modals state
    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState(null);
    
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [projectToDelete, setProjectToDelete] = useState(null);
    
    const { delete: destroy, processing: isDeleting } = useForm();

    useEffect(() => {
        if (flash?.success) {
            setToast({ message: flash.success, type: 'success' });
            setTimeout(() => setToast(null), 3500);
        }
    }, [flash]);

    const handleDelete = () => {
        if (!projectToDelete) return;
        
        destroy(route('projects.destroy', projectToDelete.id), {
            preserveScroll: true,
            onSuccess: () => {
                setIsDeleteModalOpen(false);
                setProjectToDelete(null);
            },
        });
    };

    const openEditModal = (project) => {
        setEditingProject(project);
        setIsFormModalOpen(true);
    };

    const openCreateModal = () => {
        setEditingProject(null);
        setIsFormModalOpen(true);
    };

    const confirmDelete = (project) => {
        setProjectToDelete(project);
        setIsDeleteModalOpen(true);
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="font-semibold text-xl text-blue-900 leading-tight">إدارة المشاريع</h2>}
        >
            <Head title="المشاريع" />

            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

            <div className="py-12" dir="rtl">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    
                    {/* Toolbar */}
                    <div className="mb-6 flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                        <PrimaryButton className="bg-blue-900 hover:bg-blue-800" onClick={openCreateModal}>
                            إضافة مشروع جديد
                        </PrimaryButton>
                    </div>

                    {/* Content */}
                    <div className="bg-transparent">
                        {projects.data.length === 0 ? (
                            <div className="p-16 text-center flex flex-col items-center bg-white rounded-xl shadow-sm border border-gray-200">
                                <Building className="w-16 h-16 text-gray-200 mb-4" />
                                <p className="text-gray-500 text-lg mb-6">لا توجد بيانات حالياً</p>
                                <PrimaryButton className="bg-blue-900" onClick={openCreateModal}>إنشاء أول مشروع</PrimaryButton>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {projects.data.map(project => (
                                    <div key={project.id} className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all p-6 flex flex-col h-full relative overflow-hidden group">
                                        <div className="absolute top-0 left-0 w-1 h-full bg-blue-900" />
                                        
                                        <div className="flex justify-between items-start mb-4">
                                            <h3 className="text-lg font-bold text-gray-900 line-clamp-1 pl-4" title={project.name}>
                                                {project.name}
                                            </h3>
                                            <span className={`px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap ${
                                                project.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                                            }`}>
                                                {project.status === 'active' ? 'نشط' : 'مؤرشف'}
                                            </span>
                                        </div>
                                        
                                        <p className="text-sm text-gray-600 line-clamp-2 mb-6 flex-grow">
                                            {project.description || 'لا يوجد وصف.'}
                                        </p>

                                        {/* Task Stats */}
                                        <div className="flex items-center gap-2 mb-6 bg-gray-50 p-3 rounded-lg border border-gray-100">
                                            <ListTodo className="w-5 h-5 text-blue-800" />
                                            <span className="text-sm font-medium text-gray-700">المهام الكلية:</span>
                                            <span className="text-lg font-bold text-blue-900 mr-auto">{project.task_count}</span>
                                        </div>

                                        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                            <Link 
                                                href={route('projects.tasks.index', project.id)}
                                                className="text-blue-700 hover:text-blue-900 text-sm font-bold flex items-center gap-1 transition-colors"
                                            >
                                                عرض المهام
                                                <ArrowLeft className="w-4 h-4" />
                                            </Link>
                                            
                                            <div className="flex gap-2">
                                                <button onClick={() => openEditModal(project)} className="p-2 text-gray-400 hover:text-blue-600 transition-colors rounded-lg hover:bg-blue-50">
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                                <button onClick={() => confirmDelete(project)} className="p-2 text-gray-400 hover:text-red-600 transition-colors rounded-lg hover:bg-red-50">
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Pagination */}
                        {projects.last_page > 1 && (
                            <div className="mt-8 flex justify-center gap-2" dir="ltr">
                                {projects.links.map((link, idx) => (
                                    <Link
                                        key={idx}
                                        href={link.url}
                                        className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
                                            link.active 
                                                ? 'bg-blue-900 text-white border-blue-900' 
                                                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                        } ${!link.url && 'opacity-50 cursor-not-allowed'}`}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Create/Edit Modal */}
            <Modal show={isFormModalOpen} onClose={() => setIsFormModalOpen(false)}>
                <ProjectForm 
                    project={editingProject} 
                    onClose={() => setIsFormModalOpen(false)}
                />
            </Modal>

            {/* Delete Confirmation Modal */}
            <Modal show={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} maxWidth="sm">
                <div className="p-6 text-center" dir="rtl">
                    <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
                        <Trash2 className="w-8 h-8 text-red-600" />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 mb-2">حذف المشروع</h2>
                    <p className="text-sm text-gray-500 mb-8">
                        هل أنت متأكد من حذف مشروع "{projectToDelete?.name}"؟ سيتم حذف جميع المهام المرتبطة به. لا يمكن التراجع عن هذا الإجراء.
                    </p>
                    <div className="flex justify-center gap-4">
                        <SecondaryButton onClick={() => setIsDeleteModalOpen(false)}>إلغاء</SecondaryButton>
                        <DangerButton onClick={handleDelete} disabled={isDeleting}>
                            {isDeleting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'نعم، احذف المشروع'}
                        </DangerButton>
                    </div>
                </div>
            </Modal>
        </AuthenticatedLayout>
    );
}
