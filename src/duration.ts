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

/** The minutes that `text` says, as `format` writes them, such as "1h 05m" or "45m". */
export function parse(text: string): number {
  const match = /^(?:(\d+)h )?(\d+)m$/.exec(text)
  if (match === null) throw new Error(`not a duration: ${text}`)
  return Number(match[1] ?? 0) * 60 + Number(match[2])
}
