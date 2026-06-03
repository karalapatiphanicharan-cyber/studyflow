import { useRef } from 'react';
import { useSettingsStore } from '../../store/useSettingsStore';
import { GlassCard } from '../../components/ui/GlassCard';
import { Button } from '../../components/ui/Button';

const Settings = () => {
  const { settings, setTheme, resetAllData } = useSettingsStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExportData = () => {
    const data: Record<string, unknown> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('studyflow-')) {
        const item = localStorage.getItem(key);
        if (item) {
          data[key] = JSON.parse(item);
        }
      }
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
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

        const data = JSON.parse(result) as Record<string, unknown>;
        Object.entries(data).forEach(([key, value]) => {
          if (key.startsWith('studyflow-')) {
            localStorage.setItem(key, JSON.stringify(value));
          }
        });
        window.location.reload();
      } catch (err) {
        alert('Failed to import data. Please ensure the file is a valid StudyFlow backup.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-8 pb-20 lg:pb-0">
      <div>
        <h1 className="text-3xl md:text-4xl font-black mb-2">Settings</h1>
        <p className="text-white/50 text-sm md:text-base">Customize your experience and manage your data</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Appearance */}
        <section className="space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <span>🎨</span> Appearance
          </h3>
          <GlassCard className="p-6 border-white/5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-bold">Theme Mode</p>
                <p className="text-xs text-white/40">Switch between dark and light themes</p>
              </div>
              <div className="flex gap-1 p-1 glass rounded-xl border-white/5 w-full sm:w-fit">
                <button
                  onClick={() => setTheme('light')}
                  className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-sm font-bold transition-all ${settings.theme === 'light' ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white/60'}`}
                >
                  Light
                </button>
                <button
                  onClick={() => setTheme('dark')}
                  className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-sm font-bold transition-all ${settings.theme === 'dark' ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white/60'}`}
                >
                  Dark
                </button>
              </div>
            </div>
          </GlassCard>
        </section>

        {/* Data Management */}
        <section className="space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <span>💾</span> Data Management
          </h3>
          <GlassCard className="p-6 space-y-6 border-white/5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-bold">Backup Data</p>
                <p className="text-xs text-white/40">Export your data to a JSON file</p>
              </div>
              <Button variant="outline" size="sm" onClick={handleExportData} className="flex-shrink-0">
                Export JSON
              </Button>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-bold">Restore Data</p>
                <p className="text-xs text-white/40">Import data from a backup file</p>
              </div>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImportData}
                className="hidden"
                accept=".json"
              />
              <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()} className="flex-shrink-0">
                Import JSON
              </Button>
            </div>

            <div className="pt-6 border-t border-white/5 flex items-center justify-between gap-4">
              <div>
                <p className="font-bold text-red-400">Danger Zone</p>
                <p className="text-xs text-white/40">Permanently delete all application data</p>
              </div>
              <Button variant="destructive" size="sm" onClick={() => {
                if (confirm('Are you sure you want to reset ALL data? This action cannot be undone.')) {
                  resetAllData();
                }
              }} className="flex-shrink-0">
                Reset All
              </Button>
            </div>
          </GlassCard>
        </section>

        {/* About */}
        <section className="space-y-6 md:col-span-2">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <span>ℹ️</span> About StudyFlow
          </h3>
          <GlassCard className="p-8 border-white/5">
            <div className="max-w-2xl">
              <h4 className="text-2xl font-black mb-4 italic">Plan Smarter. Study Better. Succeed Faster.</h4>
              <p className="text-white/60 leading-relaxed mb-6 text-sm md:text-base">
                StudyFlow is a premium productivity platform designed for students who demand excellence.
                Combining advanced scheduling algorithms with spaced repetition and gamification,
                it transforms the way you prepare for exams.
              </p>
              <div className="flex flex-wrap gap-3">
                <div className="glass px-4 py-2 rounded-xl text-[10px] font-bold text-white/40 uppercase tracking-widest border-white/5">Version 1.0.0</div>
                <div className="glass px-4 py-2 rounded-xl text-[10px] font-bold text-white/40 uppercase tracking-widest border-white/5">Production Ready</div>
                <div className="glass px-4 py-2 rounded-xl text-[10px] font-bold text-white/40 uppercase tracking-widest border-white/5">Local Only</div>
              </div>
            </div>
          </GlassCard>
        </section>
      </div>
    </div>
  );
};

export default Settings;
