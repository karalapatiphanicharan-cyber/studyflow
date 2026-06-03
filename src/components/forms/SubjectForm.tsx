import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import type { Subject } from '../../types';

const subjectSchema = z.object({
  name: z.string().min(1, 'Subject name is required'),
  examDate: z.string().refine((date) => new Date(date) > new Date(), {
    message: 'Exam date must be in the future',
  }),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']),
  confidenceLevel: z.number().min(0, 'Min 0').max(100, 'Max 100'),
  totalChapters: z.number().min(1, 'Min 1 chapter'),
  estimatedStudyHours: z.number().min(1, 'Min 1 study hour'),
});

export type SubjectFormValues = z.infer<typeof subjectSchema>;

interface SubjectFormProps {
  initialData?: Subject;
  onSubmit: (data: SubjectFormValues) => void;
  onCancel: () => void;
}

export const SubjectForm = ({ initialData, onSubmit, onCancel }: SubjectFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SubjectFormValues>({
    resolver: zodResolver(subjectSchema),
    defaultValues: initialData || {
      name: '',
      examDate: '',
      difficulty: 'Medium',
      confidenceLevel: 50,
      totalChapters: 10,
      estimatedStudyHours: 20,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Subject Name"
        {...register('name')}
        error={errors.name?.message}
        placeholder="e.g. Advanced Mathematics"
      />

      <Input
        label="Exam Date"
        type="date"
        {...register('examDate')}
        error={errors.examDate?.message}
      />

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground/80 ml-1">Difficulty</label>
          <select
            {...register('difficulty')}
            className="flex h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all"
          >
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>

        <Input
          label="Confidence (%)"
          type="number"
          {...register('confidenceLevel', { valueAsNumber: true })}
          error={errors.confidenceLevel?.message}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Total Chapters"
          type="number"
          {...register('totalChapters', { valueAsNumber: true })}
          error={errors.totalChapters?.message}
        />
        <Input
          label="Est. Study Hours"
          type="number"
          {...register('estimatedStudyHours', { valueAsNumber: true })}
          error={errors.estimatedStudyHours?.message}
        />
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" isLoading={isSubmitting}>
          {initialData ? 'Update Subject' : 'Add Subject'}
        </Button>
      </div>
    </form>
  );
};
