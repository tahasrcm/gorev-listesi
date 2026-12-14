import TodoItem from './TodoItem.jsx';

const EMPTY_MESSAGES = {
  all: '',
  active: 'Aktif görev yok. Harika iş! 🎉',
  completed: 'Henüz tamamlanan görev yok.',
};

/** Görevleri listeler */
export default function TodoList({ todos, filter, onUpdate, onDelete }) {
  if (todos.length === 0) {
    return EMPTY_MESSAGES[filter] ? (
      <p className="py-10 text-center text-slate-400">{EMPTY_MESSAGES[filter]}</p>
    ) : null;
  }

  return (
    <ul className="mt-2 divide-y divide-slate-100">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onUpdate={onUpdate} onDelete={onDelete} />
      ))}
    </ul>
  );
}
