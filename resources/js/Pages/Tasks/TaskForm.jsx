import { useForm } from '@inertiajs/react';
import TextInput from '@/Components/TextInput';
import InputLabel from '@/Components/InputLabel';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import { Loader2 } from 'lucide-react';

export default function TaskForm({ projectId, task = null, onClose }) {
    const isEditing = !!task;
    
    const { data, setData, post, put, processing, errors, reset } = useForm({
        title: task?.title || '',
        description: task?.description || '',
        status: task?.status || 'todo',
        priority: task?.priority || 'medium',
        due_date: task?.due_date ? task.due_date.split('T')[0] : '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (isEditing) {
            put(route('projects.tasks.update', [projectId, task.id]), {
                onSuccess: () => onClose(),
            });
        } else {
            post(route('projects.tasks.store', projectId), {
                onSuccess: () => {
                    reset();
                    onClose();
                },
            });
        }
    };

    return (
        <div className="p-6" dir="rtl">
            <h2 className="text-xl font-bold text-gray-900 mb-6 border-b pb-4">
                {isEditing ? 'تعديل المهمة' : 'إضافة مهمة جديدة'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <InputLabel htmlFor="title" value="عنوان المهمة" />
                    <TextInput
                        id="title"
                        type="text"
                        className="mt-1 block w-full"
                        value={data.title}
                        onChange={(e) => setData('title', e.target.value)}
                        required
                        isFocused
                    />
                    <InputError message={errors.title} className="mt-2" />
                </div>

                <div>
                    <InputLabel htmlFor="description" value="الوصف" />
                    <textarea
                        id="description"
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        rows="3"
                        value={data.description}
                        onChange={(e) => setData('description', e.target.value)}
                    ></textarea>
                    <InputError message={errors.description} className="mt-2" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <InputLabel htmlFor="status" value="الحالة" />
                        <select
                            id="status"
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            value={data.status}
                            onChange={(e) => setData('status', e.target.value)}
                        >
                            <option value="todo">قيد الانتظار</option>
                            <option value="in_progress">جاري العمل</option>
                            <option value="done">منجزة</option>
                        </select>
                        <InputError message={errors.status} className="mt-2" />
                    </div>

                    <div>
                        <InputLabel htmlFor="priority" value="الأولوية" />
                        <select
                            id="priority"
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            value={data.priority}
                            onChange={(e) => setData('priority', e.target.value)}
                        >
                            <option value="low">منخفضة</option>
                            <option value="medium">متوسطة</option>
                            <option value="high">عالية</option>
                        </select>
                        <InputError message={errors.priority} className="mt-2" />
                    </div>
                </div>

                <div>
                    <InputLabel htmlFor="due_date" value="تاريخ الاستحقاق (اختياري)" />
                    <TextInput
                        id="due_date"
                        type="date"
                        className="mt-1 block w-full"
                        value={data.due_date}
                        onChange={(e) => setData('due_date', e.target.value)}
                    />
                    <InputError message={errors.due_date} className="mt-2" />
                </div>

                <div className="flex items-center justify-end gap-4 mt-6 border-t pt-6">
                    <SecondaryButton onClick={onClose} disabled={processing}>
                        إلغاء
                    </SecondaryButton>
                    <PrimaryButton className="bg-blue-900 hover:bg-blue-800" disabled={processing}>
                        {processing ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                        {isEditing ? 'حفظ التعديلات' : 'إضافة المهمة'}
                    </PrimaryButton>
                </div>
            </form>
        </div>
    );
}
