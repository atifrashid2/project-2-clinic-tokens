// The 8 given tests. Do not change them. Add your own at the bottom.
function p(n) { return { name: "Patient " + n, phone: "0300-" + n }; }
function clinic(n) { const c = createClinic({ limit: 3 }); for (let i = 1; i <= n; i++) accepted(c.book(p(i)), "Booking " + i); return c; }
function statusOf(c, token) { const t = c.getTokens().find(x => x.token === token); return t ? t.status : "missing"; }

test("T1 (R1) The first patient gets token 1", () => {
  const r = clinic(0).book(p(1)); accepted(r); equal(r.token, 1, "Token");
});
test("T2 (R1) The second patient gets token 2", () => {
  const r = clinic(1).book(p(2)); accepted(r); equal(r.token, 2, "Token");
});
test("T3 (R2) The same phone cannot have two waiting tokens", () => {
  const c = clinic(1); refused(c.book(p(1))); equal(c.getTokens().length, 1, "Number of tokens");
});
test("T4 (R3) With a limit of 3, the fourth booking is refused", () => {
  const c = clinic(3); refused(c.book(p(4))); equal(c.getTokens().length, 3, "Number of tokens");
});
test("T5 (R4) Token 2 can be cancelled", () => {
  const c = clinic(3); accepted(c.cancel(2)); equal(statusOf(c, 2), "cancelled", "Status");
});
test("T6 (R3, R4) After token 2 is cancelled, the next booking gets token 4, not 2", () => {
  const c = clinic(3); refused(c.book(p(4)), "Booking when full"); c.cancel(2); const r = c.book(p(4)); accepted(r); equal(r.token, 4, "Token");
});
test("T7 (R5) Call next picks the lowest waiting token", () => {
  const c = clinic(3); c.cancel(1); const r = c.callNext(); accepted(r); equal(r.token, 2, "Token"); equal(statusOf(c, 2), "called", "Status");
});
test("T8 (R6) Nobody waiting gives a clear message", () => {
  refused(clinic(0).callNext());
});

// MY TESTS (T9+)
test("T9 (R1) An empty or whitespace-only name is refused", () => {
  const c = createClinic({ limit: 3 });
  refused(c.book({ name: "", phone: "0300-9" }), "Empty name");
  refused(c.book({ name: "   ", phone: "0300-9" }), "Whitespace name");
  equal(c.getTokens().length, 0, "Number of tokens");
});

test("T10 (R1) An empty or whitespace-only phone is refused", () => {
  const c = createClinic({ limit: 3 });
  refused(c.book({ name: "Ali", phone: "" }), "Empty phone");
  refused(c.book({ name: "Ali", phone: "   " }), "Whitespace phone");
  equal(c.getTokens().length, 0, "Number of tokens");
});

test("T11 (R6) A refused booking changes nothing", () => {
  const c = clinic(1);
  refused(c.book(p(1)), "Duplicate waiting phone");
  equal(c.getTokens().length, 1, "Number of tokens");
  equal(statusOf(c, 1), "waiting", "Status of token 1");
});

test("T12 (R3) The normal daily limit is 20", () => {
  const c = createClinic();
  for (let i = 1; i <= 20; i++) accepted(c.book(p(i)), "Booking " + i);
  refused(c.book(p(21)), "Booking 21");
  equal(c.getTokens().length, 20, "Number of tokens");
});

test("T13 (R2) After a token is cancelled the same phone can book again", () => {
  const c = clinic(1);
  accepted(c.cancel(1), "Cancel token 1");
  const r = c.book(p(1));
  accepted(r, "Rebooking after cancel");
  equal(r.token, 2, "Token");
});

test("T14 (R3, R4) Cancelled tokens do not count toward the limit", () => {
  const c = clinic(3);
  accepted(c.cancel(1), "Cancel token 1");
  accepted(c.cancel(2), "Cancel token 2");
  const r = c.book(p(4));
  accepted(r, "Booking after two cancels");
  equal(r.token, 4, "Token");
  equal(c.getTokens().length, 4, "Number of tokens");
});

test("T15 (R3, R5) A called token still counts toward the limit", () => {
  const c = clinic(3);
  accepted(c.callNext(), "Call next");
  accepted(c.cancel(2), "Cancel token 2");
  const r = c.book(p(4));
  accepted(r, "Booking 4");
  equal(r.token, 4, "Token");
  refused(c.book(p(5)), "Booking 5");
  equal(c.getTokens().length, 4, "Number of tokens");
});

test("T16 (R2) A patient whose token was called can book again", () => {
  const c = createClinic({ limit: 3 });
  accepted(c.book(p(1)), "First booking");
  accepted(c.callNext(), "Call next");
  const r = c.book(p(1));
  accepted(r, "Rebooking after call");
  equal(r.token, 2, "Token");
});
