# spec.md: WHAT we are building

## Overview
A single-day Clinic Token management web page that lets clinic staff issue sequential token numbers to patients, cancel waiting tokens, call the next patient in queue, view all tokens with their statuses, and retain data across page refreshes without crowding or confusion at the desk.

## Features
- Book a new token by entering a patient's name and phone number.
- Cancel an existing waiting token.
- Call the next waiting patient ("Call next").
- Display all tokens along with their current status: `waiting`, `called`, or `cancelled`.
- Show clear error or status messages whenever an action is refused or nobody is waiting.
- Persist all token data in browser storage so it survives page refreshes.

## Client Rules
- **R1:** A booking requires both a non-empty `name` and a non-empty `phone` number. Token numbers start at `1` and increase by `1` for each new booking.
- **R2:** One phone number cannot have two `waiting` tokens at the same time. Once a patient's token is `called` or `cancelled`, that phone number can book again.
- **R3:** The daily limit is `20` patients (configurable in tests, e.g., limit of 3). `cancelled` tokens do not count toward the daily limit, while `called` and `waiting` tokens do count.
- **R4:** Only a `waiting` token can be cancelled (`called` or already `cancelled` tokens cannot be cancelled). A cancelled token number is never reused for future bookings.
- **R5:** "Call next" selects the `waiting` token with the lowest token number and changes its status to `called`.
- **R6:** If an action is refused (missing fields, duplicate waiting phone, daily limit reached, invalid cancel) or nobody is waiting when "Call next" is clicked, nothing in the state changes and the page displays a clear message explaining why.
- **R7:** All token data and numbering state remain saved after refreshing the browser page.

## Not Included (Out of Scope)
- User login or authentication.
- SMS or external notifications.
- Automatic new-day reset (this version is strictly for a single day).

## Change Log
- Initial specification written for Version 1 (Rules R1–R7).