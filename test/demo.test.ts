import assert from "node:assert/strict"
import { test } from "node:test"
import { format, parse, sum } from "../src/duration.ts"
import { open, remaining, type Task } from "../src/tasks.ts"

const tasks: Task[] = [
  { title: "write", estimate: 50, done: false },
  { title: "read", estimate: 20, done: true },
  { title: "ship", estimate: 25, done: false },
]

test("format shows minutes under an hour", () => assert.equal(format(45), "45m"))
test("format shows hours and two-digit minutes", () => assert.equal(format(65), "1h 05m"))
test("sum adds durations", () => assert.equal(sum([10, 20]), 30))
test("open keeps the tasks not done", () => assert.deepEqual(open(tasks).map(t => t.title), ["write", "ship"]))
test("remaining adds the estimates of open tasks", () => assert.equal(remaining(tasks), 75))

test("parse reads what format writes", () => {
  for (const minutes of [0, 45, 60, 65, 600]) assert.equal(parse(format(minutes)), minutes)
})
test("parse refuses other text", () => assert.throws(() => parse("an hour")))
