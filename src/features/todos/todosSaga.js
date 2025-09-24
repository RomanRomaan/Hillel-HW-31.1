import { all, call, put, takeLatest } from 'redux-saga/effects';
import { nanoid } from 'nanoid';
import {
    requestLoadTodos,
    requestAddTodo,
    requestRemoveTodo,
    requestToggleTodo,
    requestEditTodo,
    requestClearTodos,
} from './todosActions';

import {
    setLoading,
    setError,
    loadTodosSucceeded,
    addTodoSucceeded,
    removeTodoSucceeded,
    toggleTodoSucceeded,
    editTodoSucceeded,
    clearTodosSucceeded,
} from './todosSlice';

import {
    apiLoadTodos,
    apiAddTodo,
    apiRemoveTodo,
    apiToggleTodo,
    apiEditTodo,
    apiClearTodos,
} from './todosApi';

// Отдельные воркеры под каждую операцию
function* loadTodosWorker() {
    try {
        yield put(setLoading(true));
        const todoList = yield call(apiLoadTodos);
        yield put(loadTodosSucceeded(todoList));
    } catch (error) {
        yield put(setError(error.message));
    }
}

function* addTodoWorker({ payload }) {
    try {
        yield put(setLoading(true));
        const newTodoItem = {
            id: nanoid(),
            title: payload.title.trim(),
            isCompleted: false,
        };
        const savedTodoItem = yield call(apiAddTodo, newTodoItem);
        yield put(addTodoSucceeded(savedTodoItem));
    } catch (error) {
        yield put(setError(error.message));
    }
}

function* removeTodoWorker({ payload }) {
    try {
        yield put(setLoading(true));
        const removedId = yield call(apiRemoveTodo, payload.id);
        yield put(removeTodoSucceeded(removedId));
    } catch (error) {
        yield put(setError(error.message));
    }
}

function* toggleTodoWorker({ payload }) {
    try {
        yield put(setLoading(true));
        const toggledId = yield call(apiToggleTodo, payload.id);
        yield put(toggleTodoSucceeded(toggledId));
    } catch (error) {
        yield put(setError(error.message));
    }
}

function* editTodoWorker({ payload }) {
    try {
        yield put(setLoading(true));
        const result = yield call(apiEditTodo, payload.id, payload.title.trim());
        yield put(editTodoSucceeded(result));
    } catch (error) {
        yield put(setError(error.message));
    }
}

function* clearTodosWorker() {
    try {
        yield put(setLoading(true));
        yield call(apiClearTodos);
        yield put(clearTodosSucceeded());
    } catch (error) {
        yield put(setError(error.message));
    }
}

// Вотчер: привязываем экшены к воркерам
export default function* rootTodosSaga() {
    yield all([
        takeLatest(requestLoadTodos.type, loadTodosWorker),
        takeLatest(requestAddTodo.type, addTodoWorker),
        takeLatest(requestRemoveTodo.type, removeTodoWorker),
        takeLatest(requestToggleTodo.type, toggleTodoWorker),
        takeLatest(requestEditTodo.type, editTodoWorker),
        takeLatest(requestClearTodos.type, clearTodosWorker),
    ]);
}
