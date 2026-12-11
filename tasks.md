# tasks.md: Ordered Checklist

## Tasks
- [ ] **Task 1: State setup & `localStorage` persistence (R1, R3, R7)**
  - Initialize the application state in `logic.js` (`tokens` list, `nextNumber = 1`, `dailyLimit = 20`) and implement loading/saving in `localStorage` so data persists on refresh (R7).
  - Include helper/reset support so automated tests can set a custom daily limit (e.g., `3` in T4) and run cleanly.
  - **Check:** Refreshing the page preserves saved state; baseline tests load without syntax errors.

- [ ] **Task 2: Book a token with sequential numbering & validation (R1, R2, R3, R6, R7)**
  - Implement token booking in `logic.js`: validate non-empty `name` and `phone` (R1), block duplicate `waiting` tokens for the same phone while allowing rebooking after `called`/`cancelled` (R2), enforce the daily limit counting `waiting` + `called` but excluding `cancelled` (R3), assign sequential `nextNumber` starting at `1`, save to `localStorage` (R7), and return a clear refusal message without changing state when invalid (R6).
  - **Check:** Automated tests **T1, T2, T3, T4** pass (green) in `tests.html`.

- [ ] **Task 3: Cancel a waiting token without reusing numbers (R3, R4, R6, R7)**
  - Implement token cancellation in `logic.js`: allow cancelling only `waiting` tokens (refuse `called` or already `cancelled` tokens with a clear message and no state change — R4, R6), never decrement or reuse `nextNumber` (R4), ensure cancelled tokens do not count toward the daily limit (R3), and save to `localStorage` (R7).
  - **Check:** Automated tests **T5, T6** pass (green) in `tests.html`.

- [ ] **Task 4: Call the next waiting patient (R5, R6, R7)**
  - Implement "Call next" in `logic.js`: find the `waiting` token with the lowest token number and change its status to `called` (R5), return a clear message without changing state if nobody is waiting (R6), and save to `localStorage` (R7).
  - **Check:** Automated tests **T7, T8** pass (green) in `tests.html` (all 8 tests green).

- [ ] **Task 5: Build the user interface in `index.html` (R1–R7)**
  - Connect `index.html` to `logic.js` with a booking form (name and phone), a "Call next" button, a list displaying all tokens with their status (`waiting`, `called`, `cancelled`) and a cancel button on `waiting` tokens, and a clear banner/area for refusal or status messages (R6).
  - **Check:** Manual test in browser—book tokens, cancel one, call next, trigger refusal messages, and refresh the page to confirm all data remains saved (R7).