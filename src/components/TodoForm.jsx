import { useState } from 'react';
import PrioritySelect from './PrioritySelect.jsx';

/** Yeni görev ekleme formu */
export default function TodoForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return; // Boş görev eklenmez
    onAdd(title, priority);
    setTitle('');
    setPriority('medium');
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Yeni görev ekle..."
        aria-label="Görev metni"
        className="flex-1 rounded-lg border border-slate-200 px-4 py-2 text-slate-800 outline-none placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
      />
      <PrioritySelect value={priority} onChange={setPriority} />
      <button
        type="submit"
        disabled={!title.trim()}
        className="rounded-lg bg-indigo-600 px-5 py-2 font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Ekle
      </button>
    </form>
  );
}
