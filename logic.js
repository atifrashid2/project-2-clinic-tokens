function createClinic({ limit, tokens } = {}) {
  const dailyLimit = limit === undefined ? 20 : limit;
  let list = Array.isArray(tokens)
    ? tokens.map(t => ({ token: t.token, name: t.name, phone: t.phone, status: t.status }))
    : [];

  function nextTokenNumber() {
    let max = 0;
    for (const t of list) {
      if (t.token > max) max = t.token;
    }
    return max + 1;
  }

  function book({ name, phone } = {}) {
    if (!name || !String(name).trim()) {
      return { ok: false, error: "A name is required to book a token." };
    }
    if (!phone || !String(phone).trim()) {
      return { ok: false, error: "A phone number is required to book a token." };
    }
    for (const t of list) {
      if (t.phone === phone && t.status === "waiting") {
        return { ok: false, error: "This phone number already has a waiting token." };
      }
    }
    let active = 0;
    for (const t of list) {
      if (t.status === "waiting" || t.status === "called") active++;
    }
    if (active >= dailyLimit) {
      return { ok: false, error: "The daily limit has been reached. No more tokens today." };
    }
    const token = nextTokenNumber();
    list.push({ token: token, name: name, phone: phone, status: "waiting" });
    return { ok: true, token: token };
  }

  function cancel(token) {
    for (const t of list) {
      if (t.token === token) {
        if (t.status !== "waiting") {
          return { ok: false, error: "Only a waiting token can be cancelled." };
        }
        t.status = "cancelled";
        return { ok: true };
      }
    }
    return { ok: false, error: "That token number does not exist." };
  }

  function callNext() {
    let lowest = null;
    for (const t of list) {
      if (t.status === "waiting" && (lowest === null || t.token < lowest.token)) {
        lowest = t;
      }
    }
    if (lowest === null) {
      return { ok: false, error: "Nobody is waiting to be called." };
    }
    lowest.status = "called";
    return { ok: true, token: lowest.token };
  }

  function getTokens() {
    return list.map(t => ({ token: t.token, name: t.name, phone: t.phone, status: t.status }));
  }

  return { book: book, cancel: cancel, callNext: callNext, getTokens: getTokens };
}
