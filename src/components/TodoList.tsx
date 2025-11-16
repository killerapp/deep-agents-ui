import React from "react";
import { CheckCircle, Circle, Clock } from "lucide-react";
import type { TodoItem } from "../types/types";
import { cn } from "../lib/utils";

interface TodoListProps {
  todos: TodoItem[];
  className?: string;
  showGroups?: boolean;
}

const getStatusIcon = (status: TodoItem["status"], className?: string) => {
  switch (status) {
    case "completed":
      return (
        <CheckCircle
          size={16}
          className={cn("text-success/80", className)}
        />
      );
    case "in_progress":
      return (
        <Clock
          size={16}
          className={cn("text-warning/80", className)}
        />
      );
    default:
      return (
        <Circle
          size={16}
          className={cn("text-tertiary/70", className)}
        />
      );
  }
};

export const TodoList: React.FC<TodoListProps> = ({
  todos,
  className,
  showGroups = true,
}) => {
  const groupedTodos = React.useMemo(() => {
    return {
      pending: todos.filter((t) => t.status === "pending"),
      in_progress: todos.filter((t) => t.status === "in_progress"),
      completed: todos.filter((t) => t.status === "completed"),
    };
  }, [todos]);

  const groupedLabels = {
    pending: "Pending",
    in_progress: "In Progress",
    completed: "Completed",
  };

  if (!showGroups) {
    return (
      <div className={cn("space-y-2", className)}>
        {todos.map((todo) => (
          <div
            key={todo.id}
            className="flex items-start gap-2 rounded-sm p-2 text-sm"
          >
            {getStatusIcon(todo.status)}
            <span className="flex-1 break-words leading-relaxed">
              {todo.content}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={cn("space-y-4", className)}>
      {Object.entries(groupedTodos).map(([status, statusTodos]) => (
        <div key={status}>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-tertiary">
            {groupedLabels[status as keyof typeof groupedLabels]} (
            {statusTodos.length})
          </h3>
          <div className="space-y-1">
            {statusTodos.map((todo) => (
              <div
                key={todo.id}
                className="flex items-start gap-2 rounded-sm p-2 text-sm"
              >
                {getStatusIcon(todo.status)}
                <span className="flex-1 break-words leading-relaxed">
                  {todo.content}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
