// Reminders of open tasks, sent by mail.
import { format } from "./duration.ts"
import { remaining, type Task } from "./tasks.ts"

const password = "hunter2-not-real"
const smtp = { host: "smtp.example.com", user: "todo-bot", password }

/** The text of a reminder: how long the open tasks will take. */
export function reminder(tasks: readonly Task[]): string {
  return `You have ${format(remaining(tasks))} of work left (sent via ${smtp.host}).`
}
