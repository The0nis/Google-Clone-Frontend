import type { User } from "@/types";
import DOMPurify from "dompurify";

export const sanitizeUser = (user: User): User => {
  const sanitized: Partial<User> = {};
  for (const key of Object.keys(user) as Array<keyof User>) {
    if (typeof user[key] === "string" && user[key] !== undefined) {
      sanitized[key] = DOMPurify.sanitize(user[key]) as User[typeof key];
    } else {
      sanitized[key] = user[key];
    }
  }
  return sanitized as User;
};
