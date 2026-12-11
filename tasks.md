# tasks.md: Ordered Checklist

## Tasks
- [x] **Task 1: State setup in `logic.js` (R1, R3, R4)**
  - Create `createClinic({ limit, tokens })` (both optional, normal limit 20) holding the token list in memory; next token number = highest existing `token` + 1 so cancelled numbers are never reused; implement `getTokens()` returning `[{ token, name, phone, status }]`.
  - No `localStorage` in `logic.js` — saving data belongs to `ui.js` (AGENTS.md).
  - **Check:** `tests.html` loads and shows "0 of 8 tests passed" with no JavaScript errors (failures expected until Tasks 2–4).

- [x] **Task 2: Book a token with sequential numbering & validation (R1, R2, R3, R6)**
  - Implement `book({ name, phone })` in `logic.js`: validate non-empty `name` and `phone` (R1), block a second waiting token for the same phone while allowing rebooking after `called`/`cancelled` (R2), enforce the limit counting `waiting` + `called` but excluding `cancelled` (R3), assign sequential numbers starting at 1 (R1), and return a clear refusal with no state change when invalid (R6).
  - **Check:** Automated tests **T1, T2, T3, T4** pass (green) in `tests.html`.

- [x] **Task 3: Cancel a waiting token without reusing numbers (R3, R4, R6)**
  - Implement `cancel(token)` in `logic.js`: allow cancelling only `waiting` tokens; refuse `called` or already `cancelled` tokens with a clear message and no state change (R4, R6); never reuse the cancelled number (R4); cancelled tokens stop counting toward the limit (R3).
  - **Check:** Automated tests **T5, T6** pass (green) in `tests.html`.

- [x] **Task 4: Call the next waiting patient (R5, R6)**
  - Implement `callNext()` in `logic.js`: change the lowest `waiting` token to `called` (R5); if nobody is waiting, return a clear message and change nothing (R6).
  - **Check:** Automated tests **T7, T8** pass (green) in `tests.html` (all 8 tests green).

- [x] **Task 5: Build the user interface and persistence in `index.html` + `ui.js` (R6, R7)**
  - Build the page: booking form (name and phone), "Call next" button, list of all tokens with their status and a cancel button on waiting tokens, and a clear message area for refusals (R6).
  - `ui.js` loads the saved tokens from `localStorage`, passes them into `createClinic({ tokens })`, and saves `getTokens()` back after every action so data survives refresh (R7). `logic.js` stays storage-free.
  - **Check:** Manual test in the browser — book tokens, cancel one, call next, trigger refusal messages, refresh the page and confirm all data remains saved (R7).
