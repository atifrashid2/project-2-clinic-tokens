# plan.md: HOW we will build it

## Files
- `index.html`: User interface containing the token booking form (name and phone), "Call Next" button, list of all tokens with their status (`waiting`, `called`, `cancelled`), cancel buttons for waiting tokens, and a clear status/error message area (R6).
- `logic.js`: Pure business logic and state management implementing rules R1–R7, kept separate from the DOM so `tests.js` can call functions directly.
- `tests.js` & `tests.html`: Automated test suite verifying T1–T8 against `logic.js`.
- `client-brief.md`, `AGENTS.md`, `spec.md`, `plan.md`, `tasks.md`: Project requirements, AI rules, specifications, implementation plan, and ordered task checklist.

## Data
- Saved in browser `localStorage` under a single key (e.g., `"clinic_tokens_state"`) so data persists after page refresh (R7).
- State object structure:
  - `tokens`: Array of token objects `{ number: number, name: string, phone: string, status: "waiting" | "called" | "cancelled" }`.
  - `nextNumber`: Integer starting at `1` and incrementing by `1` on every valid booking; never decrements when a token is cancelled so cancelled numbers are never reused (R1, R4).
  - `dailyLimit`: Integer defaulting to `20` (configurable for tests, e.g., `3` in T4) representing max non-cancelled (`waiting` + `called`) tokens allowed per day (R3).

## Functions
- `bookToken(name, phone)`:
  - Validates that `name` and `phone` are non-empty (R1).
  - Refuses booking if `phone` already has a token with `status === "waiting"`, allowing rebooking if previous tokens were `called` or `cancelled` (R2).
  - Refuses booking if active count (`waiting` + `called`, excluding `cancelled`) has reached `dailyLimit` (R3).
  - On refusal, leaves state unchanged and returns a clear error message (R6).
  - On success, creates a new `"waiting"` token with `nextNumber`, increments `nextNumber` by 1, saves to `localStorage` (R7), and returns the token.
- `cancelToken(number)`:
  - Finds the token by `number` and cancels it only if `status === "waiting"`, setting `status = "cancelled"` without reusing its number (R4).
  - Refuses if the token does not exist or is already `called`/`cancelled`, returning a clear message without changing state (R6).
  - Saves updated state to `localStorage` (R7).
- `callNext()`:
  - Finds the `"waiting"` token with the lowest `number` and sets its status to `"called"` (R5).
  - If no `"waiting"` token exists, changes nothing and returns a clear message (R6).
  - Saves updated state to `localStorage` (R7).
- `getTokens()` / `resetState(limit)`:
  - `getTokens()` returns all tokens with their statuses (`waiting`, `called`, `cancelled`) for UI rendering and test assertions.
  - `resetState(limit)` resets state (with optional `dailyLimit`) for clean test runs and saves to `localStorage`.

## How we will test
- Open `tests.html` in the browser to run automated tests T1–T8 in `tests.js` and verify all 8 pass (green):
  - T1 & T2 verify sequential numbering starting at 1 (R1).
  - T3 verifies duplicate phone numbers cannot have two waiting tokens (R2).
  - T4 verifies daily limit enforcement (e.g., limit of 3 refuses the 4th booking) (R3).
  - T5 & T6 verify cancelling a waiting token and ensuring its number is never reused while not counting toward the limit (R3, R4).
  - T7 verifies `callNext()` selects the lowest waiting token (R5).
  - T8 verifies calling next when nobody is waiting returns a clear message without altering state (R6).
- Manually test `index.html` in the browser by booking, cancelling, calling next, triggering error messages, and refreshing the page to confirm `localStorage` persistence (R7).