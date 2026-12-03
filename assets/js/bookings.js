// bookings.js - booking table: search, filter, sort, add / edit / delete, CSV

document.addEventListener("DOMContentLoaded", () => {
  let bookings = DataStore.getBookings();
  const clients = DataStore.getClients();
  let sortKey = "date";
  let sortAsc = false; // newest first by default
  let deleteId = null;

  const $ = id => document.getElementById(id);
  const rows = $("bookingRows");
  const bookingModal = new bootstrap.Modal($("bookingModal"));
  const deleteModal = new bootstrap.Modal($("deleteModal"));
  const toast = new bootstrap.Toast($("toast"), { delay: 2500 });
  const filterIds = ["searchInput", "typeFilter", "statusFilter", "whenFilter"];

  // fill the dropdowns
  const options = list => list.map(v => `<option value="${Fmt.esc(v)}">${Fmt.esc(v)}</option>`).join("");
  $("typeFilter").insertAdjacentHTML("beforeend", options(EVENT_TYPES));
  $("statusFilter").insertAdjacentHTML("beforeend", options(STATUSES));
  $("fType").innerHTML = options(EVENT_TYPES);
  $("fStatus").innerHTML = options(STATUSES);
  $("fClient").innerHTML = clients.map(c => `<option value="${c.id}">${Fmt.esc(c.name)}</option>`).join("");

  // other pages can link here with ?status=Pending, ?client=C01 or ?new=1
  const params = new URLSearchParams(location.search);
  if (params.get("status")) $("statusFilter").value = params.get("status");
  if (params.get("client")) $("searchInput").value = params.get("client");

  const clientName = id => (clients.find(c => c.id === id) || {}).name || "—";

  function showToast(msg) {
    $("toastText").textContent = msg;
    toast.show();
  }

  function filtered() {
    const q = $("searchInput").value.trim().toLowerCase();
    const type = $("typeFilter").value;
    const status = $("statusFilter").value;
    const when = $("whenFilter").value;
    const today = todayISO();

    return bookings
      .filter(b => !q || [b.id, b.event, b.venue, b.clientId, clientName(b.clientId)].join(" ").toLowerCase().includes(q))
      .filter(b => !type || b.type === type)
      .filter(b => !status || b.status === status)
      .filter(b => !when || (when === "upcoming" ? b.date >= today : b.date < today))
      .sort((a, b) => {
        let x = a[sortKey];
        let y = b[sortKey];
        if (sortKey === "date") {
          x = a.date + a.time;
          y = b.date + b.time;
        }
        if (typeof x === "number") return sortAsc ? x - y : y - x;
        return sortAsc ? String(x).localeCompare(y) : String(y).localeCompare(x);
      });
  }

  function render() {
    const list = filtered();
    const shownFee = list.filter(b => b.status !== "Cancelled").reduce((s, b) => s + Number(b.fee), 0);
    $("resultCount").textContent = `${list.length} of ${bookings.length} bookings`;
    $("shownTotal").textContent = Fmt.rm(shownFee);

    // arrow icon on the column being sorted
    document.querySelectorAll("th.sortable").forEach(th => {
      const icon = th.querySelector(".bi");
      if (th.dataset.sort === sortKey) icon.className = "bi " + (sortAsc ? "bi-sort-up" : "bi-sort-down");
      else icon.className = "bi bi-arrow-down-up";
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

  // same modal for new and edit; pass null for a new booking
  function openForm(booking) {
    const form = $("bookingForm");
    form.classList.remove("was-validated");
    form.reset();
    $("bookingModalTitle").textContent = booking ? `Edit booking ${booking.id}` : "New booking";
    $("fId").value = booking ? booking.id : "";

    if (booking) {
      $("fEvent").value = booking.event;
      $("fType").value = booking.type;
      $("fClient").value = booking.clientId;
      $("fVenue").value = booking.venue;
      $("fDate").value = booking.date;
      $("fTime").value = booking.time;
      $("fGuests").value = booking.guests;
      $("fFee").value = booking.fee;
      $("fStatus").value = booking.status;
      $("fNotes").value = booking.notes || "";
    } else {
      $("fStatus").value = "Pending";
      $("fDate").value = todayISO();
      $("fTime").value = "10:00";
    }
    bookingModal.show();
  }

  filterIds.forEach(id => $(id).addEventListener("input", render));

  $("clearFilters").addEventListener("click", () => {
    filterIds.forEach(id => $(id).value = "");
    render();
  });

  // click a header to sort, click again to flip the order
  document.querySelectorAll("th.sortable").forEach(th => {
    th.addEventListener("click", () => {
      if (sortKey === th.dataset.sort) {
        sortAsc = !sortAsc;
      } else {
        sortKey = th.dataset.sort;
        sortAsc = sortKey === "event"; // A-Z for names, biggest first for numbers
      }
      render();
    });
  });

  $("addBtn").addEventListener("click", () => openForm(null));

  // one listener on the table body for all edit/delete buttons
  rows.addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const booking = bookings.find(b => b.id === btn.dataset.id);

    if (btn.classList.contains("js-edit")) openForm(booking);

    if (btn.classList.contains("js-delete")) {
      deleteId = booking.id;
      $("deleteText").innerHTML = `This will remove <strong>${Fmt.esc(booking.event)}</strong> (${booking.id}) on ${Fmt.date(booking.date)}.`;
      deleteModal.show();
    }
  });

  $("confirmDelete").addEventListener("click", () => {
    bookings = bookings.filter(b => b.id !== deleteId);
    DataStore.saveBookings(bookings);
    deleteModal.hide();
    render();
    showToast(`Booking ${deleteId} deleted.`);
  });

  $("bookingForm").addEventListener("submit", e => {
    e.preventDefault();
    const form = e.target;

    // let the browser check the "required" fields first
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }

    const id = $("fId").value;
    const record = {
      id: id || DataStore.nextBookingId(),
      clientId: $("fClient").value,
      event: $("fEvent").value.trim(),
      type: $("fType").value,
      date: $("fDate").value,
      time: $("fTime").value,
      venue: $("fVenue").value.trim(),
      guests: Number($("fGuests").value) || 0,
      fee: Number($("fFee").value) || 0,
      status: $("fStatus").value,
      notes: $("fNotes").value.trim()
    };

    if (id) bookings = bookings.map(b => (b.id === id ? record : b));
    else bookings.push(record);

    DataStore.saveBookings(bookings);
    bookingModal.hide();
    render();
    showToast(id ? `Booking ${id} updated.` : `Booking ${record.id} added.`);
  });

  // exports only what is showing after filters
  $("exportBtn").addEventListener("click", () => {
    const data = filtered().map(b => ({
      ID: b.id, Date: b.date, Time: b.time, Event: b.event, Client: clientName(b.clientId),
      Type: b.type, Venue: b.venue, Guests: b.guests, Fee_RM: b.fee, Status: b.status, Notes: b.notes
    }));
    downloadCSV("cue-and-crowd-bookings.csv", data);
    showToast(`Exported ${data.length} bookings.`);
  });

  $("resetBtn").addEventListener("click", () => {
    DataStore.reset();
    bookings = DataStore.getBookings();
    render();
    showToast("Sample data restored.");
  });

  render();
  if (params.has("new")) openForm(null);
});
