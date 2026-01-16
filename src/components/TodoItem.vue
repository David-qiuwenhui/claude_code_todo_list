<script setup lang="ts">
import { ref, watchEffect } from "vue";
import type { Todo } from "../types/todo";

const props = defineProps<{
  todo: Todo;
}>();

const emit = defineEmits<{
  toggle: [id: string];
  remove: [id: string];
  edit: [id: string, title: string];
}>();

const isEditing = ref(false);
const editTitle = ref("");

const startEdit = () => {
  isEditing.value = true;
  editTitle.value = props.todo.title;
};

const saveEdit = () => {
  if (editTitle.value.trim()) {
    emit("edit", props.todo.id, editTitle.value);
  }
  isEditing.value = false;
};

const cancelEdit = () => {
  isEditing.value = false;
};

watchEffect(() => {
  editTitle.value = props.todo.title;
});
</script>

<template>
  <li class="todo-item" :class="{ completed: todo.completed }">
    <div v-if="!isEditing" class="view">
      <input
        type="checkbox"
        class="toggle"
        :checked="todo.completed"
        @change="emit('toggle', todo.id)"
      />
      <label @dblclick="startEdit">{{ todo.title }}</label>
      <button class="destroy" @click="emit('remove', todo.id)">x</button>
    </div>
    <input
      v-else
      v-model="editTitle"
      class="edit"
      type="text"
      @blur="saveEdit"
      @keyup.enter="saveEdit"
      @keyup.escape="cancelEdit"
    />
  </li>
</template>

<style scoped>
.todo-item {
  display: flex;
  align-items: center;
  padding: 10px;
  border-bottom: 1px solid #eee;
}

.todo-item.completed label {
  text-decoration: line-through;
  color: #999;
}

.view {
  display: flex;
  align-items: center;
  width: 100%;
  gap: 10px;
}

.toggle {
  width: 20px;
  height: 20px;
  cursor: pointer;
}

label {
  flex: 1;
  cursor: pointer;
}

.destroy {
  background: none;
  border: none;
  color: #cc9a9a;
  font-size: 18px;
  cursor: pointer;
}

.destroy:hover {
  color: #af5b5e;
}

.edit {
  width: 100%;
  padding: 8px;
  font-size: 16px;
  border: 1px solid #999;
  box-shadow: inset 0 -1px 5px 0 rgba(0, 0, 0, 0.2);
}
</style>
