# gitapp-codereview-demo

**A throwaway demo repository, for testing a code-review app (CodeReview, on gitapp). It is safe to delete.**

A tiny TypeScript library for a to-do list: tasks, and durations as text.

## Rules

- Every exported function has a test in `test/`.
- No credentials in the repository: secrets come from the environment.
- Durations are whole minutes, as integers.

## Testing

Run the tests with `npm test` (Node 22.18 or later).

Durations are written as `format` writes them, such as `1h 05m`.
