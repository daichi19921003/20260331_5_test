"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createTask, updateTask } from "@/services/task-service";
import { CreateTaskInput, UpdateTaskInput, createTaskSchema, updateTaskSchema } from "@/lib/validations/task";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface TaskFormProps {
  initialData?: {
    id: string;
    title: string;
    description?: string | null;
    due_date?: string | null;
  };
  onSuccess?: () => void;
}

export function TaskForm({ initialData, onSuccess }: TaskFormProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const form = useForm<CreateTaskInput | UpdateTaskInput>({
    resolver: zodResolver(initialData ? updateTaskSchema : createTaskSchema),
    defaultValues: initialData || {
      title: "",
      description: "",
      due_date: "",
    },
  });

  async function onSubmit(data: CreateTaskInput | UpdateTaskInput) {
    setLoading(true);
    try {
      if (initialData) {
        await updateTask(initialData.id, data as UpdateTaskInput);
        toast.success("タスクを更新しました");
      } else {
        await createTask(data as CreateTaskInput);
        toast.success("タスクを追加しました");
      }
      form.reset();
      setOpen(false);
      if (onSuccess) onSuccess();
    } catch (error) {
      const message = error instanceof Error ? error.message : "エラーが発生しました";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant={initialData ? "ghost" : "default"} size={initialData ? "sm" : "default"} />
        }
      >
        {initialData ? "編集" : "タスクを追加"}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{initialData ? "タスクを編集" : "新しいタスク"}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>タイトル</FormLabel>
                  <FormControl>
                    <Input placeholder="タスク名を入力..." {...field} value={field.value || ""} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>詳細</FormLabel>
                  <FormControl>
                    <Textarea placeholder="詳細があれば入力..." {...field} value={field.value || ""} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="due_date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>期限</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} value={field.value || ""} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "保存中..." : "保存"}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
