// A to-do list: tasks, each with an estimate in minutes.
import { sum } from "./duration.ts"

export type Task = { readonly title: string; readonly estimate: number; readonly done: boolean }

/** The tasks not done yet. */
export function open(tasks: readonly Task[]): Task[] {
  return tasks.filter(task => !task.done)
}

/** The minutes the tasks not done yet are estimated to take. */
export function remaining(tasks: readonly Task[]): number {
  return sum(open(tasks).map(task => task.estimate))
}

/** The tasks not done yet, the longest estimate first; equal estimates keep their order. */
export function longestFirst(tasks: readonly Task[]): Task[] {
  return [...open(tasks)].sort((a, b) => b.estimate - a.estimate)
}
