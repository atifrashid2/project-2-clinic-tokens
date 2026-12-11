# plan.md: HOW we will build it

## Files
- `index.html`: the page — booking form (name and phone), "Call next" button, list of all tokens with their status (`waiting`, `called`, `cancelled`), a cancel button on waiting tokens, and a clear message area for refusals (R6). Loads scripts with normal `<script>` tags, not modules.
- `ui.js`: buttons, rendering, and saving data with `localStorage` (R7). The only file that touches the page or storage.
- `logic.js`: rules only (R1–R6). No DOM, no `localStorage`. Exposes `createClinic({ limit, tokens })` used by both the tests and the UI.
- `tests.js`, `tests.html`, `test-tool.js`: the given test suite (T1–T8). Never modified.
- `client-brief.md`, `AGENTS.md`, `spec.md`, `plan.md`, `tasks.md`: requirements, AI rules, specification, plan, checklist.

## Data
- `logic.js` holds state in memory only:
  - `tokens`: array of `{ token, name, phone, status }` with status `"waiting"`, `"called"` or `"cancelled"`.
  - Next token number = highest existing `token` + 1 (or `1` when empty), so cancelled numbers are never reused (R1, R4).
  - `limit`: maximum number of active tokens (`waiting` + `called`, excluding `cancelled`), default `20`; tests pass e.g. `3` (R3).
- `ui.js` persists the `tokens` array in `localStorage` under one key (e.g., `"clinic_tokens"`) and passes it back into `createClinic({ tokens })` on page load, so data survives refresh (R7).

## Functions
- `createClinic({ limit, tokens })` — both optional; returns an object with the functions below.
- `book({ name, phone })` returns `{ ok: true, token: 1 }`:
  - Refuses empty `name` or `phone` (R1).
  - Refuses a second `waiting` token for the same phone; rebooking allowed after `called`/`cancelled` (R2).
  - Refuses when active count (`waiting` + `called`) has reached `limit` (R3).
  - On refusal: state unchanged and `{ ok: false, error: "clear message" }` (R6).
  - On success: new `"waiting"` token with the next number, number never reused (R1, R4).
- `cancel(token)` returns `{ ok: true }`:
  - Only a `waiting` token can be cancelled; `called`, already `cancelled`, or unknown tokens are refused with a clear message and no state change (R4, R6).
  - The cancelled number is never reused and stops counting toward the limit (R3, R4).
- `callNext()` returns `{ ok: true, token: 1 }`:
  - Picks the lowest `waiting` token and marks it `"called"` (R5).
  - Nobody waiting → refusal message, nothing changes (R6).
- `getTokens()` returns a list like `[{ token: 1, name, phone, status: "waiting" }]`.
- Every refusal is `{ ok: false, error: "clear message" }` (R6).

## How we will test
- Open `tests.html` in the browser to run the given tests T1–T8 against `logic.js`:
  - T1, T2 verify sequential numbering from 1 (R1).
  - T3 verifies one phone cannot have two waiting tokens (R2).
  - T4 verifies the daily limit (limit of 3 refuses the 4th booking) (R3).
  - T5, T6 verify cancelling and that cancelled numbers are not reused and do not count (R3, R4).
  - T7 verifies `callNext()` picks the lowest waiting token (R5).
  - T8 verifies a clear message when nobody is waiting, with no state change (R6).
- Open `index.html` in the browser: book, cancel, call next, trigger refusal messages, then refresh to confirm the data is still there (R7).
