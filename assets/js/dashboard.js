/* =========================================================================
   dashboard.js — Fills the dashboard with live figures from the data
   ========================================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const user = Auth.currentUser();
  const bookings = DataStore.getBookings();
  const clients = DataStore.getClients();
  const today = todayISO();
  const year = Stats.reportYear(bookings);

  /* ---------- Welcome banner ---------- */
  document.getElementById("welcomeTitle").textContent = `Welcome back, ${user.name.split(" ")[0]}!`;
  document.getElementById("todayLabel").textContent = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  document.querySelectorAll(".js-year").forEach(el => el.textContent = year);

  // Upcoming = today or later, not cancelled/completed, sorted by date
  const upcoming = bookings
    .filter(b => b.date >= today && (b.status === "Confirmed" || b.status === "Pending"))
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  const next = upcoming[0];
  document.getElementById("nextEventText").innerHTML = next
    ? `Your next event is <strong>${Fmt.esc(next.event)}</strong> on ${Fmt.date(next.date)} at ${Fmt.time(next.time)}, ${Fmt.esc(next.venue)}.`
    : "You have no upcoming events. Time to add a new booking!";

  /* ---------- Key figures ---------- */
  const yearBookings = Stats.inYear(bookings, year).filter(b => b.status !== "Cancelled");
  const earned = Stats.inYear(bookings, year).filter(b => b.status === "Completed").reduce((s, b) => s + Number(b.fee), 0);
  document.getElementById("statTotal").textContent = yearBookings.length;
  document.getElementById("statUpcoming").textContent = upcoming.length;
  document.getElementById("statIncome").textContent = Fmt.rm(earned);
  document.getElementById("statPending").textContent = bookings.filter(b => b.status === "Pending").length;

  /* ---------- Charts ---------- */
  if (window.Chart) {
    drawMonthlyChart("monthlyChart", bookings, year);
    drawStatusChart("statusChart", bookings);
  }

  /* ---------- Next 5 events ---------- */
  const list = document.getElementById("upcomingList");
  if (!upcoming.length) {
    list.innerHTML = `<li class="list-group-item empty-state"><i class="bi bi-calendar-x"></i>No upcoming events.</li>`;
  } else {
    list.innerHTML = upcoming.slice(0, 5).map(b => {
      const d = new Date(b.date + "T00:00:00");
      const client = DataStore.getClient(b.clientId);
      return `
        <li class="list-group-item py-3">
          <div class="d-flex gap-3 align-items-center">
            <div class="date-chip"><span class="day">${d.getDate()}</span><span class="mon">${MONTHS[d.getMonth()]}</span></div>
            <div class="flex-grow-1 min-w-0">
              <div class="fw-semibold text-truncate">${Fmt.esc(b.event)}</div>
              <div class="small text-muted text-truncate"><i class="bi bi-clock me-1"></i>${Fmt.time(b.time)} · <i class="bi bi-geo-alt me-1"></i>${Fmt.esc(b.venue)}</div>
              <div class="small text-muted text-truncate">${client ? Fmt.esc(client.name) : ""}</div>
            </div>
            <span class="badge ${Fmt.statusClass(b.status)}">${b.status}</span>
          </div>
        </li>`;
    }).join("");
  }

  /* ---------- Top clients ---------- */
  document.getElementById("topClients").innerHTML = Stats.topClients(bookings, clients).map((c, i) => `
    <tr>
      <td><span class="text-muted me-2">${i + 1}.</span>${Fmt.esc(c.name)}</td>
      <td class="text-end">${c.jobs}</td>
      <td class="text-end fw-semibold">${Fmt.rm(c.income)}</td>
    </tr>`).join("");
});
