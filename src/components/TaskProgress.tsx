import React from "react";
import { CheckCircle, Circle, Clock } from "lucide-react";
import type { TodoItem } from "../types/types";
import { cn } from "../lib/utils";

interface TaskProgressProps {
  todos: TodoItem[];
  className?: string;
  showDetails?: boolean;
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

export const TaskProgress: React.FC<TaskProgressProps> = ({
  todos,
  className,
  showDetails = false,
}) => {
  const groupedTodos = React.useMemo(() => {
    return {
      pending: todos.filter((t) => t.status === "pending"),
      in_progress: todos.filter((t) => t.status === "in_progress"),
      completed: todos.filter((t) => t.status === "completed"),
    };
  }, [todos]);

  const totalTasks = todos.length;
  const completedTasks = groupedTodos.completed.length;
  const inProgressTasks = groupedTodos.in_progress.length;
  const activeTask = groupedTodos.in_progress[0];

  if (totalTasks === 0) {
    return null;
  }

  if (completedTasks === totalTasks) {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        <CheckCircle
          size={16}
          className="text-success/80"
        />
        <span className="text-sm">All tasks completed</span>
      </div>
    );
  }

  if (activeTask && showDetails) {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        {getStatusIcon(activeTask.status)}
        <span className="text-sm">
          Task {completedTasks + 1} of {totalTasks}
        </span>
        <span className="max-w-48 truncate text-sm text-muted-foreground">
          {activeTask.content}
        </span>
      </div>
    );
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {inProgressTasks > 0 ? (
        <Clock
          size={16}
          className="text-warning/80"
        />
      ) : (
        <Circle
          size={16}
          className="text-tertiary/70"
        />
      )}
      <span className="text-sm">
        Task {completedTasks + inProgressTasks} of {totalTasks}
      </span>
    </div>
  );
};
