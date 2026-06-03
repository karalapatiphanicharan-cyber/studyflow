import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useSubjectStore } from '../../store/useSubjectStore';
import { usePlannerStore } from '../../store/usePlannerStore';
import { GlassCard } from '../../components/ui/GlassCard';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { SubjectForm, type SubjectFormValues } from '../../components/forms/SubjectForm';
import type { Subject } from '../../types';
import { cn, formatDate } from '../../lib/utils';
import { awardXP } from '../../services/gamification';

const Subjects = () => {
  const { subjects, addSubject, updateSubject, deleteSubject } = useSubjectStore();
  const { clearTasksBySubject, clearRevisionsBySubject } = usePlannerStore();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  const [deletingSubjectId, setDeletingSubjectId] = useState<string | null>(null);

  const handleAddSubject = (data: SubjectFormValues) => {
    const newSubject: Subject = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    addSubject(newSubject);
    awardXP('TASK_COMPLETED', `Added subject: ${newSubject.name}`);
    setIsAddModalOpen(false);
  };

  const handleUpdateSubject = (data: SubjectFormValues) => {
    if (editingSubject) {
      updateSubject({ ...editingSubject, ...data });
      setEditingSubject(null);
    }
  };

  const handleDeleteSubject = () => {
    if (deletingSubjectId) {
      // Order matters: clear sub-data first, then delete subject
      clearTasksBySubject(deletingSubjectId);
      clearRevisionsBySubject(deletingSubjectId);
      deleteSubject(deletingSubjectId);
      setDeletingSubjectId(null);
    }
  };

  return (
    <div className="space-y-8 pb-20 lg:pb-0">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-5xl font-black mb-2 tracking-tight">Subjects</h1>
          <p className="text-white/50 text-sm md:text-base font-medium">Manage your courses and exam preparation</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)} className="md:w-auto w-full shadow-2xl">
          + Add New Subject
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {subjects.map((subject) => (
            <GlassCard key={subject.id} className="group flex flex-col h-full border-white/5 bg-white/[0.02]">
              <div className="flex justify-between items-start mb-6">
                <span className={cn(
                  "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                  subject.difficulty === 'Hard' ? "bg-red-500/20 text-red-400" :
                  subject.difficulty === 'Medium' ? "bg-yellow-500/20 text-yellow-400" :
                  "bg-green-500/20 text-green-400"
                )}>
                  {subject.difficulty}
                </span>
                <div className="flex gap-1 md:opacity-0 md:group-hover:opacity-100 transition-all transform md:translate-x-2">
                  <button
                    onClick={() => setEditingSubject(subject)}
                    className="p-2 hover:bg-white/10 rounded-xl transition-colors text-lg"
                    aria-label="Edit Subject"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => setDeletingSubjectId(subject.id)}
                    className="p-2 hover:bg-red-500/20 rounded-xl transition-colors text-lg text-red-400"
                    aria-label="Delete Subject"
                  >
                    🗑️
                  </button>
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-1 truncate tracking-tight">{subject.name}</h3>
              <p className="text-xs text-white/40 mb-8 font-medium">Exam on {formatDate(subject.examDate)}</p>

              <div className="grid grid-cols-2 gap-4 mt-auto">
                <div className="glass bg-white/5 p-4 rounded-2xl border-white/5">
                  <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-1">Chapters</p>
                  <p className="text-xl font-bold">{subject.totalChapters}</p>
                </div>
                <div className="glass bg-white/5 p-4 rounded-2xl border-white/5">
                  <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-1">Confidence</p>
                  <p className="text-xl font-bold">{subject.confidenceLevel}%</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </AnimatePresence>

        {subjects.length === 0 && (
          <div className="col-span-full py-24 flex flex-col items-center justify-center glass rounded-[2rem] border-dashed border-white/10 text-center">
            <span className="text-7xl mb-6 animate-float" role="img" aria-label="Book">📖</span>
            <h3 className="text-2xl font-bold mb-2 tracking-tight">No subjects added</h3>
            <p className="text-white/40 mb-8 max-w-xs font-medium px-4">
              Your academic journey starts here. Add your first subject to begin tracking your progress.
            </p>
            <Button variant="outline" onClick={() => setIsAddModalOpen(true)} className="px-8">
              Add Your First Subject
            </Button>
          </div>
        )}
      </div>

      {/* Add Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Subject"
      >
        <SubjectForm onSubmit={handleAddSubject} onCancel={() => setIsAddModalOpen(false)} />
      </Modal>

      {/* Edit Modal */}
      <Modal
        isOpen={!!editingSubject}
        onClose={() => setEditingSubject(null)}
        title="Edit Subject"
      >
        {editingSubject && (
          <SubjectForm
            initialData={editingSubject}
            onSubmit={handleUpdateSubject}
            onCancel={() => setEditingSubject(null)}
          />
        )}
      </Modal>

      {/* Delete Confirmation */}
      <Modal
        isOpen={!!deletingSubjectId}
        onClose={() => setDeletingSubjectId(null)}
        title="Delete Subject"
      >
        <div className="space-y-4">
          <p className="text-white/60 font-medium">
            Are you sure you want to delete this subject? This action will permanently remove all associated study plans and revision tasks.
          </p>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="ghost" onClick={() => setDeletingSubjectId(null)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDeleteSubject} className="shadow-lg shadow-destructive/20">Delete Permanently</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Subjects;
