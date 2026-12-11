const STORAGE_KEY = "clinic_tokens";
let clinic;

function esc(s) {
  return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

function loadClinic() {
  let tokens = [];
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) tokens = parsed;
    } catch (e) {
      tokens = [];
    }
  }
  clinic = createClinic({ tokens: tokens });
}

function saveClinic() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(clinic.getTokens()));
}

function showMessage(text, ok) {
  const el = document.getElementById("message");
  el.textContent = text;
  el.className = ok ? "ok" : "error";
}

function render() {
  const tokens = clinic.getTokens();
  const container = document.getElementById("tokens");
  if (tokens.length === 0) {
    container.innerHTML = '<p id="empty">No tokens yet.</p>';
    return;
  }
  let html = "<ul>";
  for (const t of tokens) {
    html += '<li>' +
      '<span class="num">#' + t.token + "</span>" +
      '<span class="who">' + esc(t.name) + " (" + esc(t.phone) + ")</span>" +
      '<span class="status ' + t.status + '">' + t.status + "</span>";
    if (t.status === "waiting") {
      html += '<button class="cancel-btn" type="button" data-token="' + t.token + '">Cancel</button>';
    }
    html += "</li>";
  }
  html += "</ul>";
  container.innerHTML = html;
}

function afterAction(result, successText) {
  if (result.ok) {
    showMessage(successText, true);
  } else {
    showMessage(result.error, false);
  }
  saveClinic();
  render();
}

document.getElementById("book-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const result = clinic.book({ name: name, phone: phone });
  if (result.ok) {
    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
  }
  afterAction(result, result.ok ? "Token " + result.token + " booked." : "");
});

document.getElementById("call-next").addEventListener("click", function () {
  const result = clinic.callNext();
  afterAction(result, result.ok ? "Calling token " + result.token + "." : "");
});

document.getElementById("tokens").addEventListener("click", function (e) {
  const btn = e.target.closest(".cancel-btn");
  if (!btn) return;
  const token = Number(btn.dataset.token);
  const result = clinic.cancel(token);
  afterAction(result, result.ok ? "Token " + token + " cancelled." : "");
});

loadClinic();
render();
