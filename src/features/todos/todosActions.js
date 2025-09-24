import { createAction } from '@reduxjs/toolkit';

// Эти действия отправляет UI. Их слушает saga.
export const requestLoadTodos = createAction('todos/requestLoadTodos');              // payload: undefined
export const requestAddTodo = createAction('todos/requestAddTodo');                // payload: { title }
export const requestRemoveTodo = createAction('todos/requestRemoveTodo');             // payload: { id }
export const requestToggleTodo = createAction('todos/requestToggleTodo');             // payload: { id }
export const requestEditTodo = createAction('todos/requestEditTodo');               // payload: { id, title }
export const requestClearTodos = createAction('todos/requestClearTodos');             // payload: undefined
