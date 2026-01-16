import { describe, it, expect, beforeEach } from "vitest";
import { useTodos } from "../composables/useTodos";

describe("useTodos", () => {
  let todos: ReturnType<typeof useTodos>;

  beforeEach(() => {
    todos = useTodos();
  });

  describe("addTodo", () => {
    it("should add a new todo with the given title", () => {
      todos.addTodo("Test todo");

      expect(todos.todos.value).toHaveLength(1);
      expect(todos.todos.value[0].title).toBe("Test todo");
      expect(todos.todos.value[0].completed).toBe(false);
    });

    it("should trim the title before adding", () => {
      todos.addTodo("  Trimmed todo  ");

      expect(todos.todos.value[0].title).toBe("Trimmed todo");
    });

    it("should not add a todo with empty title", () => {
      todos.addTodo("");
      todos.addTodo("   ");

      expect(todos.todos.value).toHaveLength(0);
    });

    it("should generate unique ids for each todo", () => {
      todos.addTodo("Todo 1");
      todos.addTodo("Todo 2");

      expect(todos.todos.value[0].id).not.toBe(todos.todos.value[1].id);
    });
  });

  describe("removeTodo", () => {
    it("should remove a todo by id", () => {
      todos.addTodo("Todo to remove");
      const id = todos.todos.value[0].id;

      todos.removeTodo(id);

      expect(todos.todos.value).toHaveLength(0);
    });

    it("should not throw when removing non-existent todo", () => {
      expect(() => todos.removeTodo("non-existent-id")).not.toThrow();
    });

    it("should only remove the specified todo", () => {
      todos.addTodo("Todo 1");
      todos.addTodo("Todo 2");
      todos.addTodo("Todo 3");
      const idToRemove = todos.todos.value[1].id;

      todos.removeTodo(idToRemove);

      expect(todos.todos.value).toHaveLength(2);
      expect(
        todos.todos.value.find((t) => t.id === idToRemove)
      ).toBeUndefined();
    });
  });

  describe("toggleTodo", () => {
    it("should toggle todo completed state from false to true", () => {
      todos.addTodo("Toggle me");
      const id = todos.todos.value[0].id;

      todos.toggleTodo(id);

      expect(todos.todos.value[0].completed).toBe(true);
    });

    it("should toggle todo completed state from true to false", () => {
      todos.addTodo("Toggle me");
      const id = todos.todos.value[0].id;
      todos.toggleTodo(id);

      todos.toggleTodo(id);

      expect(todos.todos.value[0].completed).toBe(false);
    });

    it("should not throw when toggling non-existent todo", () => {
      expect(() => todos.toggleTodo("non-existent-id")).not.toThrow();
    });
  });

  describe("editTodo", () => {
    it("should update the todo title", () => {
      todos.addTodo("Original title");
      const id = todos.todos.value[0].id;

      todos.editTodo(id, "Updated title");

      expect(todos.todos.value[0].title).toBe("Updated title");
    });

    it("should trim the new title", () => {
      todos.addTodo("Original");
      const id = todos.todos.value[0].id;

      todos.editTodo(id, "  Trimmed title  ");

      expect(todos.todos.value[0].title).toBe("Trimmed title");
    });

    it("should not update with empty title", () => {
      todos.addTodo("Original");
      const id = todos.todos.value[0].id;

      todos.editTodo(id, "");

      expect(todos.todos.value[0].title).toBe("Original");
    });

    it("should not throw when editing non-existent todo", () => {
      expect(() =>
        todos.editTodo("non-existent-id", "New title")
      ).not.toThrow();
    });
  });

  describe("clearCompleted", () => {
    it("should remove all completed todos", () => {
      todos.addTodo("Active todo");
      todos.addTodo("Completed todo 1");
      todos.addTodo("Completed todo 2");
      todos.toggleTodo(todos.todos.value[1].id);
      todos.toggleTodo(todos.todos.value[2].id);

      todos.clearCompleted();

      expect(todos.todos.value).toHaveLength(1);
      expect(todos.todos.value[0].title).toBe("Active todo");
    });

    it("should do nothing when no completed todos exist", () => {
      todos.addTodo("Active 1");
      todos.addTodo("Active 2");

      todos.clearCompleted();

      expect(todos.todos.value).toHaveLength(2);
    });
  });

  describe("filteredTodos", () => {
    beforeEach(() => {
      todos.addTodo("Active todo");
      todos.addTodo("Completed todo");
      todos.toggleTodo(todos.todos.value[1].id);
    });

    it('should return all todos when filter is "all"', () => {
      todos.setFilter("all");

      expect(todos.filteredTodos.value).toHaveLength(2);
    });

    it('should return only active todos when filter is "active"', () => {
      todos.setFilter("active");

      expect(todos.filteredTodos.value).toHaveLength(1);
      expect(todos.filteredTodos.value[0].completed).toBe(false);
    });

    it('should return only completed todos when filter is "completed"', () => {
      todos.setFilter("completed");

      expect(todos.filteredTodos.value).toHaveLength(1);
      expect(todos.filteredTodos.value[0].completed).toBe(true);
    });
  });

  describe("activeCount", () => {
    it("should return the count of active todos", () => {
      todos.addTodo("Active 1");
      todos.addTodo("Active 2");
      todos.addTodo("Completed");
      todos.toggleTodo(todos.todos.value[2].id);

      expect(todos.activeCount.value).toBe(2);
    });

    it("should return 0 when all todos are completed", () => {
      todos.addTodo("Todo");
      todos.toggleTodo(todos.todos.value[0].id);

      expect(todos.activeCount.value).toBe(0);
    });
  });

  describe("completedCount", () => {
    it("should return the count of completed todos", () => {
      todos.addTodo("Active");
      todos.addTodo("Completed 1");
      todos.addTodo("Completed 2");
      todos.toggleTodo(todos.todos.value[1].id);
      todos.toggleTodo(todos.todos.value[2].id);

      expect(todos.completedCount.value).toBe(2);
    });

    it("should return 0 when no todos are completed", () => {
      todos.addTodo("Active 1");
      todos.addTodo("Active 2");

      expect(todos.completedCount.value).toBe(0);
    });
  });

  describe("setFilter", () => {
    it("should update the filter value", () => {
      expect(todos.filter.value).toBe("all");

      todos.setFilter("active");
      expect(todos.filter.value).toBe("active");

      todos.setFilter("completed");
      expect(todos.filter.value).toBe("completed");
    });
  });
});
