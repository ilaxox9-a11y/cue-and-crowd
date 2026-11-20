/* =========================================================================
   bookings.js — Bookings data view: search, filter, sort, add/edit/delete
   ========================================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Page state ---------- */
  let bookings = DataStore.getBookings();
  const clients = DataStore.getClients();
  let sortKey = "date";
  let sortAsc = false;            // newest first
  let deleteId = null;

  /* ---------- Element references ---------- */
  const el = id => document.getElementById(id);
  const rows = el("bookingRows");
  const bookingModal = new bootstrap.Modal(el("bookingModal"));
  const deleteModal = new bootstrap.Modal(el("deleteModal"));
  const toast = new bootstrap.Toast(el("toast"), { delay: 2500 });

  /* ---------- Fill the dropdown lists ---------- */
  const options = (list, selected) => list.map(v => `<option value="${Fmt.esc(v)}" ${v === selected ? "selected" : ""}>${Fmt.esc(v)}</option>`).join("");
  el("typeFilter").insertAdjacentHTML("beforeend", options(EVENT_TYPES));
  el("statusFilter").insertAdjacentHTML("beforeend", options(STATUSES));
  el("fType").innerHTML = options(EVENT_TYPES);
  el("fStatus").innerHTML = options(STATUSES);
  el("fClient").innerHTML = clients.map(c => `<option value="${c.id}">${Fmt.esc(c.name)}</option>`).join("");

  // Allow links like bookings.html?status=Pending or ?client=C01 or ?new=1
  const params = new URLSearchParams(location.search);
  if (params.get("status")) el("statusFilter").value = params.get("status");
  if (params.get("client")) el("searchInput").value = params.get("client");

  /* ---------- Helpers ---------- */
  const clientName = id => (clients.find(c => c.id === id) || {}).name || "—";
  const showToast = msg => { el("toastText").textContent = msg; toast.show(); };

  /** Apply search + filters + sorting, then return the list to display. */
  function filtered() {
    const q = el("searchInput").value.trim().toLowerCase();
    const type = el("typeFilter").value;
    const status = el("statusFilter").value;
    const when = el("whenFilter").value;
    const today = todayISO();

    return bookings
      .filter(b => !q || [b.id, b.event, b.venue, b.clientId, clientName(b.clientId)].join(" ").toLowerCase().includes(q))
      .filter(b => !type || b.type === type)
      .filter(b => !status || b.status === status)
      .filter(b => !when || (when === "upcoming" ? b.date >= today : b.date < today))
      .sort((a, b) => {
        let x = a[sortKey], y = b[sortKey];
        if (sortKey === "date") { x = a.date + a.time; y = b.date + b.time; }
        if (typeof x === "number") return sortAsc ? x - y : y - x;
        return sortAsc ? String(x).localeCompare(y) : String(y).localeCompare(x);
      });
  }

  /** Draw the table rows. */
  function render() {
    const list = filtered();
    el("resultCount").textContent = `${list.length} of ${bookings.length} bookings`;
    el("shownTotal").textContent = Fmt.rm(list.filter(b => b.status !== "Cancelled").reduce((s, b) => s + Number(b.fee), 0));

    // Update sort arrows
    document.querySelectorAll("th.sortable").forEach(th => {
      const icon = th.querySelector(".bi");
      icon.className = "bi " + (th.dataset.sort === sortKey ? (sortAsc ? "bi-sort-up" : "bi-sort-down") : "bi-arrow-down-up");
    });

    if (!list.length) {
      rows.innerHTML = `<tr><td colspan="8" class="empty-state"><i class="bi bi-search"></i>No bookings match your search.</td></tr>`;
      return;
    }

    rows.innerHTML = list.map(b => `
      <tr>
        <td class="text-nowrap">
          <div class="fw-semibold">${Fmt.date(b.date)}</div>
          <div class="small text-muted">${Fmt.time(b.time)}</div>
        </td>
        <td>
          <div class="fw-semibold">${Fmt.esc(b.event)}</div>
          <div class="small text-muted"><span class="me-2">${b.id}</span><i class="bi bi-geo-alt"></i> ${Fmt.esc(b.venue)}</div>
        </td>
        <td class="hide-sm small">${Fmt.esc(clientName(b.clientId))}</td>
        <td class="hide-sm"><span class="badge badge-type">${Fmt.esc(b.type)}</span></td>
        <td class="text-end hide-sm">${Number(b.guests || 0).toLocaleString()}</td>
        <td class="text-end fw-semibold text-nowrap">${Fmt.rm(b.fee)}</td>
        <td><span class="badge ${Fmt.statusClass(b.status)}">${b.status}</span></td>
        <td class="text-end text-nowrap">
          <button class="btn btn-sm btn-light border js-edit" data-id="${b.id}" title="Edit ${b.id}" aria-label="Edit ${b.id}"><i class="bi bi-pencil"></i></button>
          <button class="btn btn-sm btn-light border text-danger js-delete" data-id="${b.id}" title="Delete ${b.id}" aria-label="Delete ${b.id}"><i class="bi bi-trash3"></i></button>
        </td>
      </tr>`).join("");
  }

  /* ---------- Open the form (empty for new, filled for edit) ---------- */
  function openForm(booking) {
    const form = el("bookingForm");
    form.classList.remove("was-validated");
    form.reset();
    el("bookingModalTitle").textContent = booking ? `Edit booking ${booking.id}` : "New booking";
    el("fId").value = booking ? booking.id : "";
    if (booking) {
      el("fEvent").value = booking.event;
      el("fType").value = booking.type;
      el("fClient").value = booking.clientId;
      el("fVenue").value = booking.venue;
      el("fDate").value = booking.date;
      el("fTime").value = booking.time;
      el("fGuests").value = booking.guests;
      el("fFee").value = booking.fee;
      el("fStatus").value = booking.status;
      el("fNotes").value = booking.notes || "";
    } else {
      el("fStatus").value = "Pending";
      el("fDate").value = todayISO();
      el("fTime").value = "10:00";
    }
    bookingModal.show();
  }

  /* ---------- Events ---------- */
  ["searchInput", "typeFilter", "statusFilter", "whenFilter"].forEach(id => el(id).addEventListener("input", render));

  el("clearFilters").addEventListener("click", () => {
    ["searchInput", "typeFilter", "statusFilter", "whenFilter"].forEach(id => el(id).value = "");
    render();
  });

  // Click a column header to sort (click again to reverse)
  document.querySelectorAll("th.sortable").forEach(th => th.addEventListener("click", () => {
    if (sortKey === th.dataset.sort) sortAsc = !sortAsc;
    else { sortKey = th.dataset.sort; sortAsc = th.dataset.sort === "event"; }
    render();
  }));

  el("addBtn").addEventListener("click", () => openForm(null));

  // Edit / delete buttons (event delegation on the table body)
  rows.addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const booking = bookings.find(b => b.id === btn.dataset.id);
    if (btn.classList.contains("js-edit")) openForm(booking);
    if (btn.classList.contains("js-delete")) {
      deleteId = booking.id;
      el("deleteText").innerHTML = `This will remove <strong>${Fmt.esc(booking.event)}</strong> (${booking.id}) on ${Fmt.date(booking.date)}.`;
      deleteModal.show();
    }
  });

  el("confirmDelete").addEventListener("click", () => {
    bookings = bookings.filter(b => b.id !== deleteId);
    DataStore.saveBookings(bookings);
    deleteModal.hide();
    render();
    showToast(`Booking ${deleteId} deleted.`);
  });

  // Save (create or update)
  el("bookingForm").addEventListener("submit", e => {
    e.preventDefault();
    const form = e.target;
    if (!form.checkValidity()) {          // uses HTML5 "required" rules
      form.classList.add("was-validated");
      return;
    }
    const id = el("fId").value;
    const record = {
      id: id || DataStore.nextBookingId(),
      clientId: el("fClient").value,
      event: el("fEvent").value.trim(),
      type: el("fType").value,
      date: el("fDate").value,
      time: el("fTime").value,
      venue: el("fVenue").value.trim(),
      guests: Number(el("fGuests").value) || 0,
      fee: Number(el("fFee").value) || 0,
      status: el("fStatus").value,
      notes: el("fNotes").value.trim()
    };
    if (id) bookings = bookings.map(b => (b.id === id ? record : b));
    else bookings.push(record);
    DataStore.saveBookings(bookings);
    bookingModal.hide();
    render();
    showToast(id ? `Booking ${id} updated.` : `Booking ${record.id} added.`);
  });

  // Download the currently shown rows as a CSV file
  el("exportBtn").addEventListener("click", () => {
    const data = filtered().map(b => ({
      ID: b.id, Date: b.date, Time: b.time, Event: b.event, Client: clientName(b.clientId),
      Type: b.type, Venue: b.venue, Guests: b.guests, Fee_RM: b.fee, Status: b.status, Notes: b.notes
    }));
    downloadCSV("cue-and-crowd-bookings.csv", data);
    showToast(`Exported ${data.length} bookings.`);
  });

  el("resetBtn").addEventListener("click", () => {
    DataStore.reset();
    bookings = DataStore.getBookings();
    render();
    showToast("Sample data restored.");
  });

  /* ---------- First draw ---------- */
  render();
  if (params.has("new")) openForm(null);
});
