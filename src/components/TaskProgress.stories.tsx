import type { Meta, StoryObj } from "@storybook/react";
import { TaskProgress } from "../components/TaskProgress";
import type { TodoItem } from "../types/types";

const meta: Meta<typeof TaskProgress> = {
  title: "Components/TaskProgress",
  component: TaskProgress,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof TaskProgress>;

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

export const InProgress: Story = {
  args: {
    todos: sampleTodos,
    showDetails: false,
  },
};

export const InProgressWithDetails: Story = {
  args: {
    todos: sampleTodos,
    showDetails: true,
  },
};

export const AllCompleted: Story = {
  args: {
    todos: sampleTodos.map((todo) => ({
      ...todo,
      status: "completed" as const,
    })),
    showDetails: false,
  },
};

export const AllPending: Story = {
  args: {
    todos: sampleTodos.map((todo) => ({ ...todo, status: "pending" as const })),
    showDetails: false,
  },
};

export const Empty: Story = {
  args: {
    todos: [],
    showDetails: false,
  },
};
