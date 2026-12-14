import { PRIORITIES } from '../interfaces/todo.js';

/** Öncelik seçimi için açılır liste (hem ekleme hem düzenlemede kullanılır) */
export default function PrioritySelect({ value, onChange, className = '' }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Öncelik"
      className={`rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 ${className}`}
    >
      {Object.entries(PRIORITIES).map(([key, { label }]) => (
        <option key={key} value={key}>
          {label}
        </option>
      ))}
    </select>
  );
}
