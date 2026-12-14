import { useState } from 'react';
import { PRIORITIES } from '../interfaces/todo.js';
import PrioritySelect from './PrioritySelect.jsx';

/** Tek bir görev satırı: tamamla, düzenle, sil */
export default function TodoItem({ todo, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(todo.title);
  const [draftPriority, setDraftPriority] = useState(todo.priority);

  function startEditing() {
    setDraftTitle(todo.title);
    setDraftPriority(todo.priority);
    setIsEditing(true);
  }

  function saveEdit(e) {
    e.preventDefault();
    if (!draftTitle.trim()) return;
    onUpdate(todo.id, { title: draftTitle.trim(), priority: draftPriority });
    setIsEditing(false);
  }

  // Düzenleme modu
  if (isEditing) {
    return (
      <li className="py-3">
        <form onSubmit={saveEdit} className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Escape' && setIsEditing(false)}
            autoFocus
            aria-label="Görev metnini düzenle"
            className="flex-1 rounded-lg border border-indigo-300 px-3 py-2 text-slate-800 outline-none focus:ring-2 focus:ring-indigo-100"
          />
          <PrioritySelect value={draftPriority} onChange={setDraftPriority} />
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={!draftTitle.trim()}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              Kaydet
            </button>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="rounded-lg px-4 py-2 text-sm text-slate-500 hover:bg-slate-100"
            >
              Vazgeç
            </button>
          </div>
        </form>
      </li>
    );
  }

  // Normal görünüm
  const priority = PRIORITIES[todo.priority];

  return (
    <li className="group flex items-center gap-3 py-3">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onUpdate(todo.id, { completed: !todo.completed })}
        aria-label={todo.completed ? 'Tamamlanmadı olarak işaretle' : 'Tamamlandı olarak işaretle'}
        className="h-5 w-5 cursor-pointer accent-indigo-600"
      />

      <span
        onDoubleClick={startEditing}
        className={`flex-1 break-words ${todo.completed ? 'text-slate-400 line-through' : 'text-slate-800'}`}
      >
        {todo.title}
      </span>

      <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${priority.badge}`}>{priority.label}</span>

      <div className="flex gap-1 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100">
        <button
          type="button"
          onClick={startEditing}
          className="rounded-md px-2 py-1 text-sm text-slate-500 hover:bg-slate-100 hover:text-indigo-600"
        >
          Düzenle
        </button>
        <button
          type="button"
          onClick={() => onDelete(todo.id)}
          className="rounded-md px-2 py-1 text-sm text-slate-500 hover:bg-red-50 hover:text-red-600"
        >
          Sil
        </button>
      </div>
    </li>
  );
}
