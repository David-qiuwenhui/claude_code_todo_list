<script setup lang="ts">
import { ref } from "vue";
import TodoItem from "./TodoItem.vue";
import { useTodos } from "../composables/useTodos";
import type { TodoFilter } from "../types/todo";

const {
  filteredTodos,
  filter,
  activeCount,
  completedCount,
  addTodo,
  removeTodo,
  toggleTodo,
  editTodo,
  clearCompleted,
  setFilter,
} = useTodos();

const newTodoTitle = ref("");

const handleAddTodo = () => {
  addTodo(newTodoTitle.value);
  newTodoTitle.value = "";
};

const filters: TodoFilter[] = ["all", "active", "completed"];
</script>

<template>
  <div class="todolist">
    <header class="header">
      <h1>TodoList</h1>
      <form @submit.prevent="handleAddTodo">
        <input
          v-model="newTodoTitle"
          class="new-todo"
          placeholder="What needs to be done?"
          autofocus
        />
      </form>
    </header>

    <section
      v-if="filteredTodos.length || activeCount || completedCount"
      class="main"
    >
      <ul class="todo-list">
        <TodoItem
          v-for="todo in filteredTodos"
          :key="todo.id"
          :todo="todo"
          @toggle="toggleTodo"
          @remove="removeTodo"
          @edit="editTodo"
        />
      </ul>
    </section>

    <footer v-if="activeCount || completedCount" class="footer">
      <span class="todo-count">
        <strong>{{ activeCount }}</strong> item{{
          activeCount !== 1 ? "s" : ""
        }}
        left
      </span>

      <ul class="filters">
        <li v-for="f in filters" :key="f">
          <button :class="{ selected: filter === f }" @click="setFilter(f)">
            {{ f }}
          </button>
        </li>
      </ul>

      <button
        v-if="completedCount > 0"
        class="clear-completed"
        @click="clearCompleted"
      >
        Clear completed
      </button>
    </footer>
  </div>
</template>

<style scoped>
.todolist {
  background: #fff;
  margin: 50px auto;
  max-width: 550px;
  box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.2), 0 25px 50px 0 rgba(0, 0, 0, 0.1);
}

.header h1 {
  font-size: 80px;
  font-weight: 200;
  text-align: center;
  color: rgba(175, 47, 47, 0.15);
  margin: 0;
  padding: 20px 0;
}

.new-todo {
  width: 100%;
  padding: 16px 16px 16px 60px;
  font-size: 24px;
  border: none;
  border-bottom: 1px solid #ededed;
  box-sizing: border-box;
}

.new-todo::placeholder {
  color: #e6e6e6;
}

.todo-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 15px;
  border-top: 1px solid #e6e6e6;
  font-size: 14px;
  color: #777;
}

.filters {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 5px;
}

.filters button {
  padding: 3px 7px;
  border: 1px solid transparent;
  border-radius: 3px;
  cursor: pointer;
  background: none;
  text-transform: capitalize;
}

.filters button:hover {
  border-color: rgba(175, 47, 47, 0.1);
}

.filters button.selected {
  border-color: rgba(175, 47, 47, 0.2);
}

.clear-completed {
  background: none;
  border: none;
  cursor: pointer;
  color: inherit;
}

.clear-completed:hover {
  text-decoration: underline;
}
</style>
