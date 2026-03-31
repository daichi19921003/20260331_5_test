"use client";

import { useEffect, useState } from "react";
import { TaskItem } from "./TaskItem";
import { Task } from "@/types/task";
import { getTasks } from "@/services/task-service";

export function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  // 初回ロード
  useEffect(() => {
    async function loadTasks() {
      const data = await getTasks();
      setTasks(data);
      setLoading(false);
    }
    loadTasks();
  }, []);

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-24 bg-muted animate-pulse rounded-lg" />
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 border rounded-lg bg-muted/20">
        <p className="text-muted-foreground">タスクはありません</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}
