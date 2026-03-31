import { describe, it, expect } from "vitest";
import { createTaskSchema, updateTaskSchema } from "./task";

describe("Task Validation Schema", () => {
  describe("createTaskSchema", () => {
    it("should valid correct data", () => {
      const data = {
        title: "Test Task",
        description: "This is a test",
        due_date: "2026-03-31",
      };
      const result = createTaskSchema.safeParse(data);
      expect(result.success).toBe(true);
    });

    it("should fail when title is empty", () => {
      const data = {
        title: "",
      };
      const result = createTaskSchema.safeParse(data);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe("タイトルを入力してください");
      }
    });

    it("should fail when title is too long", () => {
      const data = {
        title: "a".repeat(101),
      };
      const result = createTaskSchema.safeParse(data);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe("タイトルは100文字以内で入力してください");
      }
    });
  });

  describe("updateTaskSchema", () => {
    it("should allow partial updates", () => {
      const data = {
        is_completed: true,
      };
      const result = updateTaskSchema.safeParse(data);
      expect(result.success).toBe(true);
    });
  });
});
