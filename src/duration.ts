// Durations, in whole minutes, as people read them.

/** `minutes` as hours and minutes, such as "1h 05m"; under an hour, just the minutes, such as "45m". */
export function format(minutes: number): string {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours === 0) return `${rest}m`
  return `${hours}h ${String(rest).padStart(2, "0")}m`
}

/** The sum of `durations`, in minutes. */
export function sum(durations: readonly number[]): number {
  return durations.reduce((total, minutes) => total + minutes, 0)
}

/** The mean of `durations`, in whole minutes. */
export function average(durations: readonly number[]): number {
  return Math.round(sum(durations) / durations.length)
}
