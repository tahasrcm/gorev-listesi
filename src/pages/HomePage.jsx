import { useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';
import { createTodo } from '../interfaces/todo.js';
import TodoForm from '../components/TodoForm.jsx';
import TodoFilter from '../components/TodoFilter.jsx';
import TodoList from '../components/TodoList.jsx';

export default function HomePage() {
  // Görevler LocalStorage'da "todos" anahtarıyla saklanır
  const [todos, setTodos] = useLocalStorage('todos', []);
  const [filter, setFilter] = useState('all');

  // EKLE
  function addTodo(title, priority) {
    setTodos((prev) => [createTodo(title, priority), ...prev]);
  }

  // GÜNCELLE (metin, öncelik veya tamamlandı durumu)
  function updateTodo(id, changes) {
    setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, ...changes } : todo)));
  }

  // SİL
  function deleteTodo(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  function clearCompleted() {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  }

  // LİSTELE (seçili filtreye göre)
  const visibleTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.length - activeCount;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-sky-50 px-4 py-12">
      <main className="mx-auto max-w-2xl">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-slate-800">Görev Listesi</h1>
          <p className="mt-2 text-slate-500">
            {todos.length === 0
              ? 'Henüz görev yok. İlk görevini ekle!'
              : `${activeCount} aktif · ${completedCount} tamamlanan görev`}
          </p>
        </header>

        <section className="rounded-2xl bg-white p-6 shadow-lg shadow-slate-200/60 ring-1 ring-slate-100">
          <TodoForm onAdd={addTodo} />

          {todos.length > 0 && (
            <TodoFilter
              filter={filter}
              onChange={setFilter}
              completedCount={completedCount}
              onClearCompleted={clearCompleted}
            />
          )}

          <TodoList todos={visibleTodos} filter={filter} onUpdate={updateTodo} onDelete={deleteTodo} />
        </section>

        <footer className="mt-6 text-center text-xs text-slate-400">
          Veriler tarayıcınızda (LocalStorage) saklanır.
        </footer>
      </main>
    </div>
  );
}
