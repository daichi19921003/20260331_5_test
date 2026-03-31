import * as z from "zod";

export const taskSchema = z.object({
  title: z
    .string()
    .min(1, "タイトルを入力してください")
    .max(100, "タイトルは100文字以内で入力してください"),
  description: z.string().nullable().optional(),
  due_date: z.string().nullable().optional(),
  is_completed: z.boolean().default(false),
});

export type TaskInput = z.infer<typeof taskSchema>;

export const createTaskSchema = taskSchema.omit({ is_completed: true });
export type CreateTaskInput = z.infer<typeof createTaskSchema>;

export const updateTaskSchema = taskSchema.partial();
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
