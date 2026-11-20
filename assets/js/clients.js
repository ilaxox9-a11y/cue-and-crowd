/* =========================================================================
   clients.js — Clients data view: card grid with search, filter and sort
   ========================================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const bookings = DataStore.getBookings();
  const el = id => document.getElementById(id);
  const modal = new bootstrap.Modal(el("clientModal"));

  /* ---------- Combine each client with figures from their bookings ---------- */
  const clients = DataStore.getClients().map(c => {
    const mine = bookings.filter(b => b.clientId === c.id);
    const done = mine.filter(b => b.status === "Completed");
    return {
      ...c,
      bookings: mine,
      jobs: done.length,
      upcoming: mine.filter(b => b.date >= todayISO() && b.status !== "Cancelled" && b.status !== "Completed").length,
      income: done.reduce((s, b) => s + Number(b.fee), 0)
    };
  });

  /** "Nilai Tech Solutions" -> "NT" */
  const initials = name => name.replace(/^(Keluarga|SMK|Hotel)\s+/i, "").split(/\s+/).slice(0, 2).map(w => w[0]).join("").toUpperCase();

  /* ---------- Summary strip ---------- */
  const types = [...new Set(clients.map(c => c.type))].sort();
  const totalIncome = clients.reduce((s, c) => s + c.income, 0);
  const typeCounts = types.map(t => ({ t, n: clients.filter(c => c.type === t).length })).sort((a, b) => b.n - a.n);
  el("sumClients").textContent = clients.length;
  el("sumRepeat").textContent = clients.filter(c => c.bookings.filter(b => b.status !== "Cancelled").length >= 2).length;
  el("sumAvg").textContent = Fmt.rm(Math.round(totalIncome / clients.length));
  el("sumTopType").textContent = typeCounts.length ? `${typeCounts[0].t} (${typeCounts[0].n})` : "—";

  el("clientType").insertAdjacentHTML("beforeend", types.map(t => `<option>${Fmt.esc(t)}</option>`).join(""));

  /* ---------- Draw the grid ---------- */
  function render() {
    const q = el("clientSearch").value.trim().toLowerCase();
    const type = el("clientType").value;
    const sort = el("clientSort").value;

    const list = clients
      .filter(c => !q || [c.name, c.contact, c.city].join(" ").toLowerCase().includes(q))
      .filter(c => !type || c.type === type)
      .sort((a, b) => {
        if (sort === "name") return a.name.localeCompare(b.name);
        if (sort === "since") return b.since.localeCompare(a.since);
        return b[sort] - a[sort];
      });

    el("clientCount").textContent = `Showing ${list.length} of ${clients.length} clients`;

    if (!list.length) {
      el("clientGrid").innerHTML = `<div class="col-12"><div class="card empty-state"><i class="bi bi-person-x"></i>No clients match your search.</div></div>`;
      return;
    }

    el("clientGrid").innerHTML = list.map(c => `
      <div class="col-sm-6 col-lg-4">
        <article class="card client-card h-100">
          <div class="card-body d-flex flex-column">
            <div class="d-flex gap-3 align-items-start mb-3">
              <div class="client-initials" aria-hidden="true">${initials(c.name)}</div>
              <div class="min-w-0">
                <h3 class="h6 mb-1">${Fmt.esc(c.name)}</h3>
                <span class="badge badge-type">${Fmt.esc(c.type)}</span>
              </div>
            </div>
            <ul class="list-unstyled small text-muted mb-3">
              <li><i class="bi bi-person me-2"></i>${Fmt.esc(c.contact)}</li>
              <li><i class="bi bi-telephone me-2"></i>${Fmt.esc(c.phone)}</li>
              <li class="text-truncate"><i class="bi bi-envelope me-2"></i>${Fmt.esc(c.email)}</li>
              <li><i class="bi bi-geo-alt me-2"></i>${Fmt.esc(c.city)}</li>
            </ul>
            <div class="row g-2 mt-auto mb-3 text-center">
              <div class="col-4"><div class="mini-stat"><strong>${c.jobs}</strong><span>Done</span></div></div>
              <div class="col-4"><div class="mini-stat"><strong>${c.upcoming}</strong><span>Upcoming</span></div></div>
              <div class="col-4"><div class="mini-stat"><strong class="text-plum">${c.income >= 1000 ? (c.income / 1000).toFixed(1) + "k" : c.income}</strong><span>RM earned</span></div></div>
            </div>
            <button class="btn btn-outline-primary btn-sm js-view" data-id="${c.id}"><i class="bi bi-eye me-1"></i>View history</button>
          </div>
        </article>
      </div>`).join("");
  }

  /* ---------- Client detail modal ---------- */
  function showClient(id) {
    const c = clients.find(x => x.id === id);
    const history = [...c.bookings].sort((a, b) => b.date.localeCompare(a.date));
    el("clientModalTitle").textContent = c.name;
    el("clientBookingsLink").href = `bookings.html?client=${encodeURIComponent(c.id)}`;
    el("clientModalBody").innerHTML = `
      <div class="row g-3 mb-3 small">
        <div class="col-sm-6"><strong>Contact:</strong> ${Fmt.esc(c.contact)}<br><strong>Phone:</strong> ${Fmt.esc(c.phone)}<br><strong>Email:</strong> ${Fmt.esc(c.email)}</div>
        <div class="col-sm-6"><strong>Type:</strong> ${Fmt.esc(c.type)}<br><strong>City:</strong> ${Fmt.esc(c.city)}<br><strong>Client since:</strong> ${Fmt.date(c.since)}</div>
      </div>
      <h3 class="h6">Booking history (${history.length})</h3>
      <div class="table-responsive">
        <table class="table table-sm align-middle mb-0">
          <thead><tr><th>Date</th><th>Event</th><th class="text-end">Fee</th><th>Status</th></tr></thead>
          <tbody>${history.map(b => `
            <tr>
              <td class="text-nowrap">${Fmt.date(b.date)}</td>
              <td>${Fmt.esc(b.event)}</td>
              <td class="text-end text-nowrap">${Fmt.rm(b.fee)}</td>
              <td><span class="badge ${Fmt.statusClass(b.status)}">${b.status}</span></td>
            </tr>`).join("") || `<tr><td colspan="4" class="text-muted">No bookings yet.</td></tr>`}
          </tbody>
        </table>
      </div>
      <p class="small text-muted mt-3 mb-0">Total earned from completed jobs: <strong class="text-plum">${Fmt.rm(c.income)}</strong></p>`;
    modal.show();
  }

  /* ---------- Events ---------- */
  ["clientSearch", "clientType", "clientSort"].forEach(id => el(id).addEventListener("input", render));
  el("clientGrid").addEventListener("click", e => {
    const btn = e.target.closest(".js-view");
    if (btn) showClient(btn.dataset.id);
  });

  render();
});
