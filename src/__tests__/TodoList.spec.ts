import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import TodoList from "../components/TodoList.vue";

describe("TodoList", () => {
  const mountComponent = () => {
    return mount(TodoList);
  };

  describe("rendering", () => {
    it("should render the header with title", () => {
      const wrapper = mountComponent();

      expect(wrapper.find("h1").text()).toBe("TodoList");
    });

    it("should render the input for new todos", () => {
      const wrapper = mountComponent();

      const input = wrapper.find(".new-todo");
      expect(input.exists()).toBe(true);
      expect(input.attributes("placeholder")).toBe("What needs to be done?");
    });

    it("should not show footer when no todos exist", () => {
      const wrapper = mountComponent();

      expect(wrapper.find(".footer").exists()).toBe(false);
    });
  });

  describe("adding todos", () => {
    it("should add a todo when pressing enter", async () => {
      const wrapper = mountComponent();

      const input = wrapper.find(".new-todo");
      await input.setValue("New todo item");
      await wrapper.find("form").trigger("submit");

      expect(wrapper.find(".todo-item").exists()).toBe(true);
      expect(wrapper.text()).toContain("New todo item");
    });

    it("should clear input after adding todo", async () => {
      const wrapper = mountComponent();

      const input = wrapper.find(".new-todo");
      await input.setValue("New todo");
      await wrapper.find("form").trigger("submit");

      expect((input.element as HTMLInputElement).value).toBe("");
    });

    it("should show footer after adding todo", async () => {
      const wrapper = mountComponent();

      await wrapper.find(".new-todo").setValue("New todo");
      await wrapper.find("form").trigger("submit");

      expect(wrapper.find(".footer").exists()).toBe(true);
    });
  });

  describe("todo count", () => {
    it("should show correct item count", async () => {
      const wrapper = mountComponent();

      await wrapper.find(".new-todo").setValue("Todo 1");
      await wrapper.find("form").trigger("submit");
      await wrapper.find(".new-todo").setValue("Todo 2");
      await wrapper.find("form").trigger("submit");

      expect(wrapper.find(".todo-count").text()).toContain("2 items left");
    });

    it("should use singular form for single item", async () => {
      const wrapper = mountComponent();

      await wrapper.find(".new-todo").setValue("Single todo");
      await wrapper.find("form").trigger("submit");

      expect(wrapper.find(".todo-count").text()).toContain("1 item left");
    });

    it("should update count when todo is completed", async () => {
      const wrapper = mountComponent();

      await wrapper.find(".new-todo").setValue("Todo");
      await wrapper.find("form").trigger("submit");
      await wrapper.find(".toggle").trigger("change");

      expect(wrapper.find(".todo-count").text()).toContain("0 items left");
    });
  });

  describe("filtering", () => {
    const setupTodosWithStates = async (wrapper: ReturnType<typeof mount>) => {
      await wrapper.find(".new-todo").setValue("Active todo");
      await wrapper.find("form").trigger("submit");
      await wrapper.find(".new-todo").setValue("Completed todo");
      await wrapper.find("form").trigger("submit");
      const toggles = wrapper.findAll(".toggle");
      await toggles[1].trigger("change");
    };

    it("should show all todos by default", async () => {
      const wrapper = mountComponent();
      await setupTodosWithStates(wrapper);

      expect(wrapper.findAll(".todo-item")).toHaveLength(2);
    });

    it("should filter to show only active todos", async () => {
      const wrapper = mountComponent();
      await setupTodosWithStates(wrapper);

      const filterButtons = wrapper.findAll(".filters button");
      await filterButtons[1].trigger("click");

      expect(wrapper.findAll(".todo-item")).toHaveLength(1);
      expect(wrapper.text()).toContain("Active todo");
    });

    it("should filter to show only completed todos", async () => {
      const wrapper = mountComponent();
      await setupTodosWithStates(wrapper);

      const filterButtons = wrapper.findAll(".filters button");
      await filterButtons[2].trigger("click");

      expect(wrapper.findAll(".todo-item")).toHaveLength(1);
      expect(wrapper.text()).toContain("Completed todo");
    });

    it("should highlight the selected filter", async () => {
      const wrapper = mountComponent();
      await setupTodosWithStates(wrapper);

      const filterButtons = wrapper.findAll(".filters button");
      expect(filterButtons[0].classes()).toContain("selected");

      await filterButtons[1].trigger("click");
      expect(filterButtons[1].classes()).toContain("selected");
    });
  });

  describe("clear completed", () => {
    it("should show clear completed button when completed todos exist", async () => {
      const wrapper = mountComponent();

      await wrapper.find(".new-todo").setValue("Todo");
      await wrapper.find("form").trigger("submit");
      await wrapper.find(".toggle").trigger("change");

      expect(wrapper.find(".clear-completed").exists()).toBe(true);
    });

    it("should hide clear completed button when no completed todos", async () => {
      const wrapper = mountComponent();

      await wrapper.find(".new-todo").setValue("Todo");
      await wrapper.find("form").trigger("submit");

      expect(wrapper.find(".clear-completed").exists()).toBe(false);
    });

    it("should remove completed todos when clear completed is clicked", async () => {
      const wrapper = mountComponent();

      await wrapper.find(".new-todo").setValue("Keep me");
      await wrapper.find("form").trigger("submit");
      await wrapper.find(".new-todo").setValue("Remove me");
      await wrapper.find("form").trigger("submit");
      const toggles = wrapper.findAll(".toggle");
      await toggles[1].trigger("change");
      await wrapper.find(".clear-completed").trigger("click");

      expect(wrapper.findAll(".todo-item")).toHaveLength(1);
      expect(wrapper.text()).toContain("Keep me");
      expect(wrapper.text()).not.toContain("Remove me");
    });
  });

  describe("removing todos", () => {
    it("should remove todo when delete button is clicked", async () => {
      const wrapper = mountComponent();

      await wrapper.find(".new-todo").setValue("Delete me");
      await wrapper.find("form").trigger("submit");
      await wrapper.find(".destroy").trigger("click");

      expect(wrapper.findAll(".todo-item")).toHaveLength(0);
    });
  });
});
