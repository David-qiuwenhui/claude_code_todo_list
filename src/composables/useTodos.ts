import { ref, computed } from "vue";
import type { Todo, TodoFilter } from "../types/todo";

const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
};

export function useTodos() {
  const todos = ref<Todo[]>([]);
  const filter = ref<TodoFilter>("all");

  const filteredTodos = computed(() => {
    switch (filter.value) {
      case "active":
        return todos.value.filter((todo) => !todo.completed);
      case "completed":
        return todos.value.filter((todo) => todo.completed);
      default:
        return todos.value;
    }
  });

  const activeCount = computed(() => {
    return todos.value.filter((todo) => !todo.completed).length;
  });

  const completedCount = computed(() => {
    return todos.value.filter((todo) => todo.completed).length;
  });

  const addTodo = (title: string): void => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    todos.value.push({
      id: generateId(),
      title: trimmedTitle,
      completed: false,
    });
  };

  const removeTodo = (id: string): void => {
    const index = todos.value.findIndex((todo) => todo.id === id);
    if (index !== -1) {
      todos.value.splice(index, 1);
    }
  };

  const toggleTodo = (id: string): void => {
    const todo = todos.value.find((todo) => todo.id === id);
    if (todo) {
      todo.completed = !todo.completed;
    }
  };

  const editTodo = (id: string, title: string): void => {
    const todo = todos.value.find((todo) => todo.id === id);
    if (todo) {
      const trimmedTitle = title.trim();
      if (trimmedTitle) {
        todo.title = trimmedTitle;
      }
    }
  };

  const clearCompleted = (): void => {
    todos.value = todos.value.filter((todo) => !todo.completed);
  };

  const setFilter = (newFilter: TodoFilter): void => {
    filter.value = newFilter;
  };

  return {
    todos,
    filter,
    filteredTodos,
    activeCount,
    completedCount,
    addTodo,
    removeTodo,
    toggleTodo,
    editTodo,
    clearCompleted,
    setFilter,
  };
}
