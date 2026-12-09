// A to-do list: tasks, each with an estimate in minutes.

export type Task = { readonly title: string; readonly estimate: number; readonly done: boolean }

/** The tasks not done yet. */
export function open(tasks: readonly Task[]): Task[] {
  return tasks.filter(task => !task.done)
}

/** The minutes the tasks not done yet are estimated to take. */
export function remaining(tasks: readonly Task[]): number {
  return open(tasks).reduce((total, task) => total + task.estimate, 0)
}
