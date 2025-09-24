import { createSlice } from '@reduxjs/toolkit';

// Структура одного элемента
// { id: string, title: string, isCompleted: boolean }

const initialState = {
    todoList: [],
    isLoading: false,
    errorMessage: null,
};

const todosSlice = createSlice({
    name: 'todos',
    initialState,
    reducers: {
        // Служебные стейты
        setLoading(state, { payload }) {
            state.isLoading = payload;
            if (payload) state.errorMessage = null;
        },
        setError(state, { payload }) {
            state.errorMessage = payload || 'Сталася помилка';
            state.isLoading = false;
        },

        // Успешные результаты операций
        loadTodosSucceeded(state, { payload }) {
            state.todoList = payload || [];
            state.isLoading = false;
        },
        addTodoSucceeded(state, { payload }) {
            state.todoList.push(payload);
            state.isLoading = false;
        },
        removeTodoSucceeded(state, { payload: removedId }) {
            state.todoList = state.todoList.filter((todoItem) => todoItem.id !== removedId);
            state.isLoading = false;
        },
        toggleTodoSucceeded(state, { payload: toggledId }) {
            const todoItem = state.todoList.find((item) => item.id === toggledId);
            if (todoItem) todoItem.isCompleted = !todoItem.isCompleted;
            state.isLoading = false;
        },
        editTodoSucceeded(state, { payload }) {
            const { id, title } = payload;
            const todoItem = state.todoList.find((item) => item.id === id);
            if (todoItem) todoItem.title = title;
            state.isLoading = false;
        },
        clearTodosSucceeded(state) {
            state.todoList = [];
            state.isLoading = false;
        },
    },
});

export const {
    setLoading,
    setError,
    loadTodosSucceeded,
    addTodoSucceeded,
    removeTodoSucceeded,
    toggleTodoSucceeded,
    editTodoSucceeded,
    clearTodosSucceeded,
} = todosSlice.actions;

export default todosSlice.reducer;

// Простой набор селекторов
export const selectTodoList = (state) => state.todos.todoList;
export const selectIsLoading = (state) => state.todos.isLoading;
export const selectErrorMessage = (state) => state.todos.errorMessage;
