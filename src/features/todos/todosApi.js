const STORAGE_KEY = 'todos';
const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

function readAllFromStorage() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

function writeAllToStorage(todoList) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todoList));
}

// Имитируем API
export async function apiLoadTodos() {
    await delay();
    return readAllFromStorage();
}

export async function apiAddTodo(newTodoItem) {
    await delay();
    const currentList = readAllFromStorage();
    currentList.push(newTodoItem);
    writeAllToStorage(currentList);
    return newTodoItem;
}

export async function apiRemoveTodo(id) {
    await delay();
    const updatedList = readAllFromStorage().filter((item) => item.id !== id);
    writeAllToStorage(updatedList);
    return id;
}

export async function apiToggleTodo(id) {
    await delay();
    const updatedList = readAllFromStorage().map((item) =>
        item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
    );
    writeAllToStorage(updatedList);
    return id;
}

export async function apiEditTodo(id, title) {
    await delay();
    const updatedList = readAllFromStorage().map((item) =>
        item.id === id ? { ...item, title } : item
    );
    writeAllToStorage(updatedList);
    return { id, title };
}

export async function apiClearTodos() {
    await delay();
    writeAllToStorage([]);
    return true;
}
