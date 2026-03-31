import { TaskForm } from "@/components/tasks/TaskForm";
import { TaskList } from "@/components/tasks/TaskList";
import { Separator } from "@/components/ui/separator";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">マイタスク</h2>
          <p className="text-muted-foreground mt-1">今日のやるべきことを整理しましょう</p>
        </div>
        <TaskForm />
      </div>

      <Separator />

      <div className="grid gap-4">
        <TaskList />
      </div>
    </div>
  );
}
