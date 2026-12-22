import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Circle, Plus, Trash2 } from 'lucide-react';
import { getUiBaseLang } from '../data/hubTranslations';
import { FarmTask, Language } from '../types/app';

const TASKS_KEY = 'paiyir_mozhi_tasks_v1';

interface ScheduleTabProps {
  lang: Language;
}

export function ScheduleTab({ lang }: ScheduleTabProps) {
  const isTa = getUiBaseLang(lang) === 'ta';
  const [tasks, setTasks] = useState<FarmTask[]>(() => {
    try {
      const raw = localStorage.getItem(TASKS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore
    }
    return [];
  });
  const [title, setTitle] = useState('');
  const [crop, setCrop] = useState('Tomato');
  const [category, setCategory] = useState<FarmTask['category']>('scouting');
  const [dueDate, setDueDate] = useState(() => new Date().toISOString().slice(0, 10));

  useEffect(() => {
    try {
      localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore
    }
  }, [tasks]);

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const item: FarmTask = {
      id: `t_${Date.now()}`,
      title: title.trim(),
      crop,
      category,
      dueDate,
      completed: false,
    };
    setTasks((prev) => [item, ...prev].sort((a, b) => a.dueDate.localeCompare(b.dueDate)));
    setTitle('');
  };

  const categoryLabel = (cat: FarmTask['category']) => {
    const map: Record<FarmTask['category'], { ta: string; en: string }> = {
      sowing: { ta: 'விதைப்பு', en: 'Sowing' },
      irrigation: { ta: 'பாசனம்', en: 'Irrigation' },
      fertilizer: { ta: 'உரமிடல்', en: 'Fertilizer' },
      scouting: { ta: 'பயிர் ஆய்வு', en: 'Scouting' },
      treatment: { ta: 'பாதுகாப்பு / பராமரிப்பு', en: 'Protection' },
      harvest: { ta: 'அறுவடை', en: 'Harvest' },
    };
    return isTa ? map[cat].ta : map[cat].en;
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={addTask}
        className="bg-white rounded-2xl border border-[#DCE6DF] p-5 sm:p-6 space-y-4"
      >
        <h2 className="text-xl font-bold text-[#14231A]">
          {isTa ? 'பயிர் செயல் திட்டம் & நினைவூட்டல்கள்' : 'Crop Activity Schedule'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={isTa ? 'எ.கா: அடி உரம் இடுதல்' : 'e.g., Check leaf undersides'}
            className="min-h-[44px] px-3 rounded-xl border border-[#CBD8CF] text-sm lg:col-span-2"
            required
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as FarmTask['category'])}
            className="min-h-[44px] px-3 rounded-xl border border-[#CBD8CF] bg-white text-sm"
          >
            {(['sowing', 'irrigation', 'fertilizer', 'scouting', 'treatment', 'harvest'] as const).map(
              (c) => (
                <option key={c} value={c}>
                  {categoryLabel(c)}
                </option>
              )
            )}
          </select>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="min-h-[44px] px-3 rounded-xl border border-[#CBD8CF] text-sm tabular-nums"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <select
            value={crop}
            onChange={(e) => setCrop(e.target.value)}
            className="min-h-[40px] px-3 rounded-xl border border-[#CBD8CF] bg-white text-sm"
          >
            <option value="Tomato">{isTa ? 'தக்காளி' : 'Tomato'}</option>
            <option value="Potato">{isTa ? 'உருளைக்கிழங்கு' : 'Potato'}</option>
            <option value="Pepper">{isTa ? 'குடைமிளகாய்' : 'Pepper'}</option>
          </select>
          <button
            type="submit"
            className="min-h-[44px] px-5 rounded-xl bg-[#15803D] text-white font-semibold text-sm hover:bg-[#166534] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{isTa ? 'நினைவூட்டல் சேர்' : 'Add Reminder'}</span>
          </button>
        </div>
      </form>

      {tasks.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#DCE6DF] p-8 text-center text-sm text-[#4A5D51]">
          {isTa
            ? 'விதைப்பு, உரம், நீர் பாசனம் மற்றும் அறுவடைக்கான பணிகளை இங்கே சேர்க்கவும்.'
            : 'No scheduled activities yet. Add reminders for sowing, irrigation, nutrients, or harvest.'}
        </div>
      ) : (
        <div className="space-y-2.5">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="bg-white rounded-2xl border border-[#DCE6DF] px-4 py-3.5 flex items-center justify-between gap-3"
            >
              <button
                type="button"
                onClick={() =>
                  setTasks((prev) =>
                    prev.map((t) => (t.id === task.id ? { ...t, completed: !t.completed } : t))
                  )
                }
                className="flex items-center gap-3 text-left flex-1 min-w-0 cursor-pointer"
              >
                {task.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0" />
                ) : (
                  <Circle className="w-5 h-5 text-[#8A9D90] shrink-0" />
                )}
                <div className="min-w-0">
                  <p
                    className={`text-sm sm:text-base font-semibold truncate ${
                      task.completed ? 'line-through text-[#6B7E72]' : 'text-[#14231A]'
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="text-xs text-[#5A6D61] inline-flex items-center gap-1.5 tabular-nums">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{task.dueDate}</span>
                    <span>·</span>
                    <span>{categoryLabel(task.category)}</span>
                    <span>·</span>
                    <span>{task.crop}</span>
                  </p>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setTasks((prev) => prev.filter((t) => t.id !== task.id))}
                className="min-h-[40px] min-w-[40px] rounded-lg text-[#5A6D61] hover:text-[#991B1B] hover:bg-[#FEF2F2] flex items-center justify-center cursor-pointer"
                aria-label="Delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
