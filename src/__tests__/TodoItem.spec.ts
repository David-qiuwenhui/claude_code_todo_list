import { describe, it, expect, vi } from "vitest";
import { mount } from "@vue/test-utils";
import TodoItem from "../components/TodoItem.vue";
import type { Todo } from "../types/todo";

describe("TodoItem", () => {
  const createTodo = (overrides: Partial<Todo> = {}): Todo => ({
    id: "1",
    title: "Test todo",
    completed: false,
    ...overrides,
  });

  const mountComponent = (todo: Todo) => {
    return mount(TodoItem, {
      props: { todo },
    });
  };

  describe("rendering", () => {
    it("should display the todo title", () => {
      const todo = createTodo({ title: "My Todo" });
      const wrapper = mountComponent(todo);

      expect(wrapper.text()).toContain("My Todo");
    });

    it("should show checkbox as unchecked for incomplete todo", () => {
      const todo = createTodo({ completed: false });
      const wrapper = mountComponent(todo);

      const checkbox = wrapper.find('input[type="checkbox"]');
      expect((checkbox.element as HTMLInputElement).checked).toBe(false);
    });

    it("should show checkbox as checked for completed todo", () => {
      const todo = createTodo({ completed: true });
      const wrapper = mountComponent(todo);

      const checkbox = wrapper.find('input[type="checkbox"]');
      expect((checkbox.element as HTMLInputElement).checked).toBe(true);
    });

    it("should apply completed class when todo is completed", () => {
      const todo = createTodo({ completed: true });
      const wrapper = mountComponent(todo);

      expect(wrapper.find(".todo-item").classes()).toContain("completed");
    });

    it("should not apply completed class when todo is not completed", () => {
      const todo = createTodo({ completed: false });
      const wrapper = mountComponent(todo);

      expect(wrapper.find(".todo-item").classes()).not.toContain("completed");
    });
  });

  describe("toggle", () => {
    it("should emit toggle event with todo id when checkbox is changed", async () => {
      const todo = createTodo({ id: "test-id" });
      const wrapper = mountComponent(todo);

      await wrapper.find('input[type="checkbox"]').trigger("change");

      expect(wrapper.emitted("toggle")).toBeTruthy();
      expect(wrapper.emitted("toggle")![0]).toEqual(["test-id"]);
    });
  });

  describe("remove", () => {
    it("should emit remove event with todo id when delete button is clicked", async () => {
      const todo = createTodo({ id: "delete-id" });
      const wrapper = mountComponent(todo);

      await wrapper.find(".destroy").trigger("click");

      expect(wrapper.emitted("remove")).toBeTruthy();
      expect(wrapper.emitted("remove")![0]).toEqual(["delete-id"]);
    });
  });

  describe("edit", () => {
    it("should enter edit mode on double click", async () => {
      const todo = createTodo();
      const wrapper = mountComponent(todo);

      await wrapper.find("label").trigger("dblclick");

      expect(wrapper.find("input.edit").exists()).toBe(true);
    });

    it("should populate edit input with current title", async () => {
      const todo = createTodo({ title: "Edit me" });
      const wrapper = mountComponent(todo);

      await wrapper.find("label").trigger("dblclick");

      const input = wrapper.find("input.edit");
      expect((input.element as HTMLInputElement).value).toBe("Edit me");
    });

    it("should emit edit event on enter key", async () => {
      const todo = createTodo({ id: "edit-id", title: "Original" });
      const wrapper = mountComponent(todo);

      await wrapper.find("label").trigger("dblclick");
      const input = wrapper.find("input.edit");
      await input.setValue("Updated title");
      await input.trigger("keyup.enter");

      expect(wrapper.emitted("edit")).toBeTruthy();
      expect(wrapper.emitted("edit")![0]).toEqual(["edit-id", "Updated title"]);
    });

    it("should emit edit event on blur", async () => {
      const todo = createTodo({ id: "blur-id", title: "Original" });
      const wrapper = mountComponent(todo);

      await wrapper.find("label").trigger("dblclick");
      const input = wrapper.find("input.edit");
      await input.setValue("Blurred title");
      await input.trigger("blur");

      expect(wrapper.emitted("edit")).toBeTruthy();
      expect(wrapper.emitted("edit")![0]).toEqual(["blur-id", "Blurred title"]);
    });

    it("should exit edit mode on escape without emitting edit", async () => {
      const todo = createTodo({ title: "Original" });
      const wrapper = mountComponent(todo);

      await wrapper.find("label").trigger("dblclick");
      const input = wrapper.find("input.edit");
      await input.setValue("Changed");
      await input.trigger("keyup.escape");

      expect(wrapper.find("input.edit").exists()).toBe(false);
      expect(wrapper.emitted("edit")).toBeFalsy();
    });

    it("should hide view elements when in edit mode", async () => {
      const todo = createTodo();
      const wrapper = mountComponent(todo);

      await wrapper.find("label").trigger("dblclick");

      expect(wrapper.find(".view").exists()).toBe(false);
    });
  });
});
