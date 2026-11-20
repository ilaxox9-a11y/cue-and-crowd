/* =========================================================================
   data.js — Sample dataset & data helpers (the "Model" layer)
   Cue & Crowd · Emcee Booking Manager
   -------------------------------------------------------------------------
   There is no database in this prototype. The seed data below is copied
   into the browser's localStorage the first time the app runs, so any
   booking you add, edit or delete stays saved in your browser.
   All names and contact details are fictional sample data.
   ========================================================================= */

/* ---------- Seed data: clients ---------- */
const SEED_CLIENTS = [
  { id: "C01", name: "Nilai Tech Solutions Sdn Bhd", type: "Corporate",     contact: "Encik Hafiz Rahman",   phone: "012-345 6781", email: "events@nilaitech.example",      city: "Nilai",         since: "2024-03-12" },
  { id: "C02", name: "Seri Melati Event Planner",    type: "Event Planner", contact: "Puan Salmah Idris",    phone: "013-222 4810", email: "salmah@serimelati.example",     city: "Seremban",      since: "2023-08-01" },
  { id: "C03", name: "Kelab Rekreasi Labu",          type: "Community",     contact: "Encik Zulkifli Omar",  phone: "019-778 1203", email: "kelab.labu@example.com",        city: "Labu",          since: "2025-01-20" },
  { id: "C04", name: "SMK Taman Bukit Indah",        type: "Education",     contact: "Cikgu Norazah Malik",  phone: "06-761 2290",  email: "pentadbiran@smktbi.example",    city: "Seremban",      since: "2024-06-05" },
  { id: "C05", name: "Persatuan Belia Rantau",       type: "Community",     contact: "Encik Amirul Hakim",   phone: "017-660 9125", email: "belia.rantau@example.com",      city: "Rantau",        since: "2025-04-14" },
  { id: "C06", name: "Dewan Usahawan Senawang",      type: "Corporate",     contact: "Puan Lee Mei Ling",    phone: "016-334 0912", email: "secretariat@dus.example",       city: "Senawang",      since: "2024-11-02" },
  { id: "C07", name: "Keluarga Ahmad Fauzi",         type: "Private",       contact: "Encik Ahmad Fauzi",    phone: "011-2345 6620", email: "afauzi.family@example.com",    city: "Seremban 2",    since: "2026-01-08" },
  { id: "C08", name: "Keluarga Tan Wei Ming",        type: "Private",       contact: "Mr Tan Wei Ming",      phone: "012-909 3341", email: "weiming.tan@example.com",       city: "Rasah",         since: "2026-02-17" },
  { id: "C09", name: "Akademi Kemahiran Mantin",     type: "Education",     contact: "Dr Faridah Yusof",     phone: "06-758 4410",  email: "hep@akm.example",               city: "Mantin",        since: "2025-02-25" },
  { id: "C10", name: "Hotel Seri Linggi",            type: "Hospitality",   contact: "Ms Priya Nair",        phone: "06-647 7700",  email: "banquet@serilinggi.example",    city: "Port Dickson",  since: "2024-09-10" },
  { id: "C11", name: "Unit Komuniti Daerah Jempol",  type: "Government",    contact: "Puan Rohana Ismail",   phone: "06-458 1022",  email: "komuniti.jempol@example.gov",   city: "Bahau",         since: "2023-05-18" },
  { id: "C12", name: "Keluarga Rajendran",           type: "Private",       contact: "Mr S. Rajendran",      phone: "014-889 2016", email: "rajendran.fam@example.com",     city: "Nilai",         since: "2026-05-30" }
];

/* ---------- Seed data: bookings ----------
   fee is in Ringgit Malaysia (RM). status: Completed | Confirmed | Pending | Cancelled */
const SEED_BOOKINGS = [
  { id: "BK-2601", clientId: "C11", event: "Majlis Sambutan Tahun Baharu Komuniti", type: "Official Ceremony", date: "2026-01-10", time: "20:00", venue: "Dewan Orang Ramai Bahau",        guests: 400, fee: 800,  status: "Completed", notes: "Bilingual script (BM/EN)." },
  { id: "BK-2602", clientId: "C04", event: "Hari Anugerah Cemerlang",                type: "School Event",      date: "2026-01-24", time: "08:30", venue: "Dewan Besar SMK Taman Bukit Indah", guests: 900, fee: 500,  status: "Completed", notes: "Protocol for VIP arrival." },
  { id: "BK-2603", clientId: "C07", event: "Majlis Perkahwinan Aiman & Sofea",       type: "Wedding",           date: "2026-02-07", time: "11:00", venue: "Dewan Seri Kenanga, Seremban 2",  guests: 800, fee: 1200, status: "Completed", notes: "Bersanding at 1:30 pm." },
  { id: "BK-2604", clientId: "C01", event: "Annual Kick-off Dinner 2026",            type: "Corporate Dinner",  date: "2026-02-20", time: "19:30", venue: "Ballroom, Hotel Seri Linggi",     guests: 350, fee: 2000, status: "Completed", notes: "Lucky draw segment." },
  { id: "BK-2605", clientId: "C08", event: "Wedding Dinner — Wei Ming & Jia Hui",    type: "Wedding",           date: "2026-03-14", time: "19:00", venue: "Restoran Golden Lotus, Rasah",    guests: 500, fee: 1500, status: "Completed", notes: "Yam seng toast at 9 pm." },
  { id: "BK-2606", clientId: "C02", event: "Majlis Pertunangan Hakim & Izzah",       type: "Wedding",           date: "2026-03-28", time: "10:00", venue: "Rumah pengantin, Paroi",          guests: 150, fee: 450,  status: "Completed", notes: "Small family event." },
  { id: "BK-2607", clientId: "C05", event: "Rumah Terbuka Aidilfitri Belia",         type: "Community Event",   date: "2026-04-11", time: "12:00", venue: "Padang Awam Rantau",              guests: 1200, fee: 700, status: "Completed", notes: "Outdoor; bring backup mic." },
  { id: "BK-2608", clientId: "C06", event: "Forum Usahawan Muda",                    type: "Corporate Event",   date: "2026-04-25", time: "09:00", venue: "Auditorium Dewan Usahawan",       guests: 250, fee: 900,  status: "Completed", notes: "Moderate Q&A session." },
  { id: "BK-2609", clientId: "C09", event: "Majlis Konvokesyen Ke-5",                type: "Official Ceremony", date: "2026-05-09", time: "08:00", venue: "Dewan Utama Akademi Kemahiran",   guests: 1000, fee: 1500, status: "Completed", notes: "Two sessions (AM/PM)." },
  { id: "BK-2610", clientId: "C02", event: "Majlis Perkahwinan Danial & Aisyah",     type: "Wedding",           date: "2026-05-23", time: "11:30", venue: "Laman Seri Melati, Seremban",     guests: 1000, fee: 1300, status: "Completed", notes: "Silat performance cue." },
  { id: "BK-2611", clientId: "C03", event: "Karnival Sukan Komuniti Labu",           type: "Community Event",   date: "2026-06-06", time: "07:30", venue: "Stadium Mini Labu",               guests: 600, fee: 600,  status: "Completed", notes: "Prize-giving at noon." },
  { id: "BK-2612", clientId: "C12", event: "Engagement Ceremony — Kavitha & Arun",   type: "Wedding",           date: "2026-06-20", time: "10:00", venue: "Dewan Komuniti Nilai",            guests: 200, fee: 600,  status: "Cancelled", notes: "Postponed by family." },
  { id: "BK-2613", clientId: "C10", event: "Hotel Anniversary Gala",                 type: "Corporate Dinner",  date: "2026-07-04", time: "20:00", venue: "Grand Hall, Hotel Seri Linggi",   guests: 450, fee: 2200, status: "Completed", notes: "Black-tie dress code." },
  { id: "BK-2614", clientId: "C11", event: "Sambutan Hari Kebangsaan Peringkat Daerah", type: "Official Ceremony", date: "2026-08-30", time: "20:30", venue: "Dataran Bahau",               guests: 3000, fee: 1000, status: "Completed", notes: "Countdown to midnight." },
  { id: "BK-2615", clientId: "C01", event: "Product Launch: NilaiCloud",             type: "Corporate Event",   date: "2026-08-15", time: "10:00", venue: "Nilai Tech HQ Atrium",            guests: 180, fee: 1500, status: "Completed", notes: "Live-streamed." },
  { id: "BK-2616", clientId: "C04", event: "Hari Sukan Sekolah",                     type: "School Event",      date: "2026-07-18", time: "07:30", venue: "Padang SMK Taman Bukit Indah",    guests: 1100, fee: 400,  status: "Completed", notes: "House colours commentary." },
  { id: "BK-2617", clientId: "C02", event: "Majlis Perkahwinan Faris & Nurul",       type: "Wedding",           date: "2026-09-12", time: "12:00", venue: "Dewan Serbaguna Senawang",        guests: 900, fee: 1200, status: "Completed", notes: "" },
  { id: "BK-2618", clientId: "C06", event: "Malam Anugerah Usahawan",                type: "Corporate Dinner",  date: "2026-09-26", time: "20:00", venue: "Ballroom, Hotel Seri Linggi",     guests: 400, fee: 1800, status: "Completed", notes: "12 award categories." },
  { id: "BK-2619", clientId: "C09", event: "Hari Terbuka Akademi",                   type: "School Event",      date: "2026-10-10", time: "09:00", venue: "Kampus Akademi Kemahiran Mantin", guests: 700, fee: 650,  status: "Completed", notes: "" },
  { id: "BK-2620", clientId: "C05", event: "Malam Kebudayaan Belia",                 type: "Community Event",   date: "2026-10-24", time: "20:00", venue: "Dewan Orang Ramai Rantau",        guests: 500, fee: 700,  status: "Completed", notes: "Cultural performances." },
  { id: "BK-2621", clientId: "C07", event: "Majlis Akikah & Kesyukuran",             type: "Community Event",   date: "2026-11-07", time: "11:00", venue: "Rumah keluarga, Seremban 2",      guests: 200, fee: 350,  status: "Completed", notes: "" },
  { id: "BK-2622", clientId: "C08", event: "Company Family Day (referral)",          type: "Corporate Event",   date: "2026-11-21", time: "08:00", venue: "Taman Tasik Seremban",            guests: 300, fee: 900,  status: "Confirmed", notes: "Games emcee." },
  { id: "BK-2623", clientId: "C03", event: "Majlis Penyampaian Hadiah Pertandingan", type: "Community Event",   date: "2026-11-28", time: "15:00", venue: "Dewan Kelab Rekreasi Labu",       guests: 250, fee: 450,  status: "Confirmed", notes: "" },
  { id: "BK-2624", clientId: "C01", event: "Year-End Appreciation Dinner",           type: "Corporate Dinner",  date: "2026-12-05", time: "19:30", venue: "Ballroom, Hotel Seri Linggi",     guests: 380, fee: 2000, status: "Confirmed", notes: "Long-service awards." },
  { id: "BK-2625", clientId: "C02", event: "Majlis Perkahwinan Irfan & Balqis",      type: "Wedding",           date: "2026-12-12", time: "11:00", venue: "Dewan Seri Kenanga, Seremban 2",  guests: 1000, fee: 1300, status: "Confirmed", notes: "Merenjis & bersanding." },
  { id: "BK-2626", clientId: "C10", event: "New Year's Eve Countdown Party",         type: "Corporate Event",   date: "2026-12-31", time: "21:00", venue: "Poolside, Hotel Seri Linggi",     guests: 600, fee: 2500, status: "Pending",   notes: "Awaiting contract." },
  { id: "BK-2627", clientId: "C12", event: "Engagement Ceremony — Kavitha & Arun",   type: "Wedding",           date: "2027-01-16", time: "10:00", venue: "Dewan Komuniti Nilai",            guests: 200, fee: 600,  status: "Confirmed", notes: "New date after postponement." },
  { id: "BK-2628", clientId: "C04", event: "Hari Anugerah Cemerlang 2027",           type: "School Event",      date: "2027-01-23", time: "08:30", venue: "Dewan Besar SMK Taman Bukit Indah", guests: 900, fee: 500, status: "Pending",   notes: "Waiting for school letter." },
  { id: "BK-2629", clientId: "C11", event: "Program Jelajah Komuniti",               type: "Official Ceremony", date: "2027-02-06", time: "09:00", venue: "Dewan Orang Ramai Bahau",         guests: 500, fee: 800,  status: "Pending",   notes: "" },
  { id: "BK-2630", clientId: "C06", event: "Business Networking Night",              type: "Corporate Event",   date: "2027-02-20", time: "19:00", venue: "Auditorium Dewan Usahawan",       guests: 200, fee: 1000, status: "Pending",   notes: "Quote sent." }
];

/* ---------- Constants used by forms and filters ---------- */
const EVENT_TYPES = ["Wedding", "Corporate Dinner", "Corporate Event", "Official Ceremony", "School Event", "Community Event"];
const STATUSES    = ["Confirmed", "Pending", "Completed", "Cancelled"];

/* localStorage keys (versioned so a future change can reset old data) */
const STORE_KEYS = { bookings: "cc_bookings_v1", clients: "cc_clients_v1" };

/* ---------- DataStore: read/write helpers ---------- */
const DataStore = {
  /** Copy seed data into localStorage if it is not there yet. */
  init() {
    if (!localStorage.getItem(STORE_KEYS.bookings)) {
      localStorage.setItem(STORE_KEYS.bookings, JSON.stringify(SEED_BOOKINGS));
    }
    if (!localStorage.getItem(STORE_KEYS.clients)) {
      localStorage.setItem(STORE_KEYS.clients, JSON.stringify(SEED_CLIENTS));
    }
  },

  /** Return all bookings (array of objects). */
  getBookings() {
    this.init();
    try { return JSON.parse(localStorage.getItem(STORE_KEYS.bookings)) || []; }
    catch (e) { return [...SEED_BOOKINGS]; }
  },

  /** Save the full bookings array. */
  saveBookings(list) {
    localStorage.setItem(STORE_KEYS.bookings, JSON.stringify(list));
  },

  /** Return all clients. */
  getClients() {
    this.init();
    try { return JSON.parse(localStorage.getItem(STORE_KEYS.clients)) || []; }
    catch (e) { return [...SEED_CLIENTS]; }
  },

  /** Find one client by id. */
  getClient(id) {
    return this.getClients().find(c => c.id === id);
  },

  /** Create the next booking id, e.g. BK-2631. */
  nextBookingId() {
    const nums = this.getBookings().map(b => parseInt(b.id.replace("BK-", ""), 10));
    return "BK-" + (Math.max(2600, ...nums) + 1);
  },

  /** Put the original sample data back (used by "Reset sample data"). */
  reset() {
    localStorage.setItem(STORE_KEYS.bookings, JSON.stringify(SEED_BOOKINGS));
    localStorage.setItem(STORE_KEYS.clients, JSON.stringify(SEED_CLIENTS));
  }
};

/* ---------- Formatting helpers shared by every page ---------- */
const Fmt = {
  /** 1500 -> "RM 1,500" */
  rm(n) { return "RM " + Number(n || 0).toLocaleString("en-MY"); },

  /** "2026-02-07" -> "7 Feb 2026" */
  date(iso) {
    const d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  },

  /** "19:30" -> "7:30 PM" */
  time(t) {
    if (!t) return "";
    const [h, m] = t.split(":").map(Number);
    const suffix = h >= 12 ? "PM" : "AM";
    return ((h % 12) || 12) + ":" + String(m).padStart(2, "0") + " " + suffix;
  },

  /** Bootstrap badge class for each status. */
  statusClass(status) {
    return { Confirmed: "badge-confirmed", Pending: "badge-pending", Completed: "badge-completed", Cancelled: "badge-cancelled" }[status] || "text-bg-secondary";
  },

  /** Escape text before placing it in HTML (prevents broken markup / XSS). */
  esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }
};

/** Today's date as "YYYY-MM-DD" in local time (used to find upcoming events). */
function todayISO() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

/** Turn an array of objects into a CSV file and download it (Download feature). */
function downloadCSV(filename, rows) {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const lines = [headers.join(",")].concat(
    rows.map(r => headers.map(h => '"' + String(r[h] ?? "").replace(/"/g, '""') + '"').join(","))
  );
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
}
