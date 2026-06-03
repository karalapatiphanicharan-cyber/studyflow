import React, { useRef } from 'react';
import { useSettingsStore } from '../../store/useSettingsStore';
import { useSubjectStore } from '../../store/useSubjectStore';
import { usePlannerStore } from '../../store/usePlannerStore';
import { useProgressStore } from '../../store/useProgressStore';
import { useAchievementStore } from '../../store/useAchievementStore';
import { GlassCard } from '../../components/ui/GlassCard';
import { Button } from '../../components/ui/Button';

const Settings = () => {
  const resetAllData = useSettingsStore((state) => state.resetAllData);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExportData = () => {
    const exportData = {
      subjects: useSubjectStore.getState().subjects,
      tasks: usePlannerStore.getState().tasks,
      revisions: usePlannerStore.getState().revisions,
      stats: useProgressStore.getState().stats,
      activities: useProgressStore.getState().activities,
      achievements: useAchievementStore.getState().achievements,
      version: '1.0.0',
      exportedAt: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `studyflow-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleImportData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const result = e.target?.result;
        if (typeof result !== 'string') return;

        const data = JSON.parse(result);

        if (data.subjects) useSubjectStore.getState().setSubjects(data.subjects);
        if (data.tasks) usePlannerStore.getState().setTasks(data.tasks);
        if (data.revisions) usePlannerStore.getState().setRevisions(data.revisions);
        if (data.stats) useProgressStore.getState().setStats(data.stats);
        if (data.activities) useProgressStore.getState().setActivities(data.activities);
        if (data.achievements) useAchievementStore.getState().setAchievements(data.achievements);

        alert('Data successfully restored!');
        window.location.reload();
      } catch (err) {
        alert('Failed to import data. Please ensure the file is a valid StudyFlow backup.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-10 pb-20 lg:pb-0">
      <div>
        <h1 className="text-3xl md:text-5xl font-black mb-2 tracking-tight">Settings</h1>
        <p className="text-white/50 text-sm md:text-base font-medium">Manage your academic data and system preferences</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <section className="space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-3 opacity-80">
            <span className="text-2xl">💾</span> Data & Backup
          </h3>
          <GlassCard className="p-8 space-y-8 border-white/5 bg-white/[0.02]">
            <div className="flex items-center justify-between gap-6">
              <div>
                <p className="font-bold text-lg tracking-tight">Export Academic OS</p>
                <p className="text-xs text-white/40 font-medium">Download a complete backup of your subjects, plans, and XP.</p>
              </div>
              <Button variant="outline" size="sm" onClick={handleExportData} className="px-6 shrink-0">
                Export
              </Button>
            </div>

            <div className="flex items-center justify-between gap-6">
              <div>
                <p className="font-bold text-lg tracking-tight">Restore System</p>
                <p className="text-xs text-white/40 font-medium">Upload a previously exported StudyFlow JSON file.</p>
              </div>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImportData}
                className="hidden"
                accept=".json"
              />
              <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()} className="px-6 shrink-0">
                Import
              </Button>
            </div>

            <div className="pt-8 border-t border-white/5 flex items-center justify-between gap-6">
              <div>
                <p className="font-bold text-lg tracking-tight text-red-400">Wipe All Data</p>
                <p className="text-xs text-white/40 font-medium text-red-400/60">Permanently delete everything. This cannot be undone.</p>
              </div>
              <Button variant="destructive" size="sm" onClick={() => {
                if (confirm('DANGER: This will permanently delete all your study data, XP, and achievements. Continue?')) {
                  resetAllData();
                }
              }} className="px-6 shrink-0 shadow-lg shadow-destructive/20">
                Reset
              </Button>
            </div>
          </GlassCard>
        </section>

        <section className="space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-3 opacity-80">
            <span className="text-2xl">ℹ️</span> System Info
          </h3>
          <GlassCard className="p-8 border-white/5 bg-white/[0.02]">
            <div className="max-w-2xl">
              <h4 className="text-2xl font-black mb-6 italic tracking-tight">StudyFlow v1.0.0</h4>
              <p className="text-white/60 leading-relaxed mb-8 font-medium text-sm md:text-base">
                Your Academic Operating System is currently running in local-only mode.
                All data is stored in your browser's persistent storage.
                We recommend exporting your data weekly to ensure your progress is never lost.
              </p>
              <div className="flex flex-wrap gap-3">
                <div className="glass px-4 py-2 rounded-xl text-[10px] font-black text-white/40 uppercase tracking-[0.2em] border-white/5">Build: stable</div>
                <div className="glass px-4 py-2 rounded-xl text-[10px] font-black text-white/40 uppercase tracking-[0.2em] border-white/5">Engine: react-v19</div>
                <div className="glass px-4 py-2 rounded-xl text-[10px] font-black text-white/40 uppercase tracking-[0.2em] border-white/5">Storage: 99% Free</div>
              </div>
            </div>
          </GlassCard>
        </section>
      </div>
    </div>
  );
};

export default Settings;
