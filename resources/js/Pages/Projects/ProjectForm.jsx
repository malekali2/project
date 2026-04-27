import { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import TextInput from '@/Components/TextInput';
import InputLabel from '@/Components/InputLabel';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import { Loader2 } from 'lucide-react';

export default function ProjectForm({ project = null, onClose }) {
    const isEditing = !!project;
    
    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: project?.name || '',
        description: project?.description || '',
        status: project?.status || 'active',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (isEditing) {
            put(route('projects.update', project.id), {
                onSuccess: () => {
                    onClose();
                },
            });
        } else {
            post(route('projects.store'), {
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
                {isEditing ? 'تعديل المشروع' : 'إضافة مشروع جديد'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <InputLabel htmlFor="name" value="اسم المشروع" />
                    <TextInput
                        id="name"
                        type="text"
                        className="mt-1 block w-full"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                        isFocused
                    />
                    <InputError message={errors.name} className="mt-2" />
                </div>

                <div>
                    <InputLabel htmlFor="description" value="وصف المشروع" />
                    <textarea
                        id="description"
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        rows="3"
                        value={data.description}
                        onChange={(e) => setData('description', e.target.value)}
                    ></textarea>
                    <InputError message={errors.description} className="mt-2" />
                </div>

                <div>
                    <InputLabel htmlFor="status" value="حالة المشروع" />
                    <select
                        id="status"
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        value={data.status}
                        onChange={(e) => setData('status', e.target.value)}
                    >
                        <option value="active">نشط</option>
                        <option value="archived">مؤرشف</option>
                    </select>
                    <InputError message={errors.status} className="mt-2" />
                </div>

                <div className="flex items-center justify-end gap-4 mt-6 border-t pt-6">
                    <SecondaryButton onClick={onClose} disabled={processing}>
                        إلغاء
                    </SecondaryButton>
                    <PrimaryButton className="bg-blue-900 hover:bg-blue-800" disabled={processing}>
                        {processing ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                        {isEditing ? 'حفظ التعديلات' : 'إضافة المشروع'}
                    </PrimaryButton>
                </div>
            </form>
        </div>
    );
}
