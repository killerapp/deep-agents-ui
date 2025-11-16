import type { Meta, StoryObj } from "@storybook/react";
import { TodoList } from "../components/TodoList";
import type { TodoItem } from "../types/types";

const meta: Meta<typeof TodoList> = {
  title: "Components/TodoList",
  component: TodoList,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof TodoList>;

const sampleTodos: TodoItem[] = [
  {
    id: "1",
    content: "Analyze user requirements",
    status: "completed",
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "2",
    content: "Design system architecture",
    status: "completed",
    updatedAt: new Date("2024-01-02"),
  },
  {
    id: "3",
    content: "Implement core functionality",
    status: "in_progress",
    updatedAt: new Date("2024-01-03"),
  },
  {
    id: "4",
    content: "Write unit tests",
    status: "pending",
    updatedAt: new Date("2024-01-04"),
  },
  {
    id: "5",
    content: "Deploy to production",
    status: "pending",
    updatedAt: new Date("2024-01-05"),
  },
];

export const Default: Story = {
  args: {
    todos: sampleTodos,
    showGroups: true,
  },
};

export const WithoutGroups: Story = {
  args: {
    todos: sampleTodos,
    showGroups: false,
  },
};

export const OnlyPending: Story = {
  args: {
    todos: sampleTodos.filter((todo) => todo.status === "pending"),
    showGroups: true,
  },
};

export const Empty: Story = {
  args: {
    todos: [],
    showGroups: true,
  },
};
