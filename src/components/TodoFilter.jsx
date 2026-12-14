import { FILTERS } from '../interfaces/todo.js';

/** Tümü / Aktif / Tamamlanan filtre düğmeleri */
export default function TodoFilter({ filter, onChange, completedCount, onClearCompleted }) {
  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
      <div className="flex gap-1 rounded-lg bg-slate-100 p-1">
        {Object.entries(FILTERS).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => onChange(key)}
            className={`rounded-md px-3 py-1 text-sm font-medium transition ${
              filter === key ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {completedCount > 0 && (
        <button
          type="button"
          onClick={onClearCompleted}
          className="text-sm text-slate-400 transition hover:text-red-500"
        >
          Tamamlananları temizle
        </button>
      )}
    </div>
  );
}
