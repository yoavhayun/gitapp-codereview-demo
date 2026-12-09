import assert from "node:assert/strict"
import { test } from "node:test"
import { average, format, sum } from "../src/duration.ts"
import { longestFirst, open, remaining, type Task } from "../src/tasks.ts"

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

test("longestFirst orders open tasks by estimate, longest first", () => {
  const mixed: Task[] = [
    { title: "a", estimate: 10, done: false },
    { title: "b", estimate: 40, done: false },
    { title: "c", estimate: 99, done: true },
    { title: "d", estimate: 25, done: false },
  ]
  assert.deepEqual(longestFirst(mixed).map(t => t.title), ["b", "d", "a"])
})

test("average rounds to whole minutes", () => assert.equal(average([10, 25]), 18))
