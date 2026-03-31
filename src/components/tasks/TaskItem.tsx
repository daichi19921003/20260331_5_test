"use client";

import { Task } from "@/types/task";
import { deleteTask, updateTask } from "@/services/task-service";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { TaskForm } from "./TaskForm";
import { format } from "date-fns";
import { ja } from "date-fns/locale";

export function TaskItem({ task }: { task: Task }) {
  async function toggleComplete() {
    try {
      await updateTask(task.id, { is_completed: !task.is_completed });
      toast.success(task.is_completed ? "タスクを未完了に戻しました" : "タスクを完了しました");
    } catch (error) {
      const message = error instanceof Error ? error.message : "エラーが発生しました";
      toast.error(message);
    }
  }

  async function handleDelete() {
    if (!confirm("本当に削除しますか？")) return;
    try {
      await deleteTask(task.id);
      toast.success("タスクを削除しました");
    } catch (error) {
      const message = error instanceof Error ? error.message : "エラーが発生しました";
      toast.error(message);
    }
  }

  return (
    <Card className={task.is_completed ? "opacity-60" : ""}>
      <CardContent className="p-4 flex items-center gap-4">
        <Checkbox checked={task.is_completed} onCheckedChange={toggleComplete} />
        <div className="flex-1 min-w-0">
          <h3 className={`font-medium ${task.is_completed ? "line-through text-muted-foreground" : ""}`}>
            {task.title}
          </h3>
          {task.description && (
            <p className="text-sm text-muted-foreground truncate">{task.description}</p>
          )}
          {task.due_date && (
            <p className="text-xs text-muted-foreground mt-1">
              期限: {format(new Date(task.due_date), "yyyy/MM/dd", { locale: ja })}
            </p>
          )}
        </div>
        <div className="flex items-center gap-1">
          <TaskForm initialData={task} />
          <Button variant="ghost" size="sm" className="text-destructive" onClick={handleDelete}>
            削除
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
