import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  requestLoadTodos,
  requestAddTodo,
  requestRemoveTodo,
  requestToggleTodo,
  requestEditTodo,
  requestClearTodos,
} from './features/todos/todosActions';
import {
  selectTodoList,
  selectIsLoading,
  selectErrorMessage,
} from './features/todos/todosSlice';

export default function App() {
  const dispatch = useDispatch();

  const todoList = useSelector(selectTodoList);
  const isLoading = useSelector(selectIsLoading);
  const errorMessage = useSelector(selectErrorMessage);

  const [newTitle, setNewTitle] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState('');

  // Загружаем список при старте
  useEffect(() => {
    dispatch(requestLoadTodos());
  }, [dispatch]);

  function handleCreateTodo(event) {
    event.preventDefault();
    if (!newTitle.trim()) return;
    dispatch(requestAddTodo({ title: newTitle }));
    setNewTitle('');
  }

  function beginEditing(todoItem) {
    setEditingId(todoItem.id);
    setEditingTitle(todoItem.title);
  }

  function saveEditing() {
    if (!editingTitle.trim()) return;
    dispatch(requestEditTodo({ id: editingId, title: editingTitle }));
    setEditingId(null);
    setEditingTitle('');
  }

  return (
    <div style={{ maxWidth: 560, margin: '24px auto', fontFamily: 'ui-sans-serif' }}>
      <h2>Todo (Redux-Saga, понятные имена)</h2>

      <form onSubmit={handleCreateTodo} style={{ display: 'flex', gap: 8 }}>
        <input
          placeholder="Нова задача…"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit">Додати</button>
      </form>

      <div style={{ marginTop: 8 }}>
        <button onClick={() => dispatch(requestClearTodos())}>Очистити все</button>
      </div>

      {isLoading && <p>Завантаження…</p>}
      {errorMessage && <p style={{ color: 'crimson' }}>{errorMessage}</p>}

      <ul style={{ marginTop: 12, padding: 0, listStyle: 'none' }}>
        {todoList.map((todoItem) => (
          <li
            key={todoItem.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 0',
              borderBottom: '1px solid #eee',
            }}
          >
            <input
              type="checkbox"
              checked={todoItem.isCompleted}
              onChange={() => dispatch(requestToggleTodo({ id: todoItem.id }))}
            />

            {editingId === todoItem.id ? (
              <>
                <input
                  style={{ flex: 1, padding: 6 }}
                  value={editingTitle}
                  onChange={(e) => setEditingTitle(e.target.value)}
                />
                <button onClick={saveEditing}>Зберегти</button>
                <button onClick={() => setEditingId(null)}>Скасувати</button>
              </>
            ) : (
              <>
                <span
                  style={{
                    flex: 1,
                    textDecoration: todoItem.isCompleted ? 'line-through' : 'none',
                    opacity: todoItem.isCompleted ? 0.6 : 1,
                  }}
                >
                  {todoItem.title}
                </span>
                <button onClick={() => beginEditing(todoItem)}>Редагувати</button>
                <button onClick={() => dispatch(requestRemoveTodo({ id: todoItem.id }))}>
                  Видалити
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
