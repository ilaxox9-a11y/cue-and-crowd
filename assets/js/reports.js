/* =========================================================================
   reports.js — Interactive reports. Changing the year redraws everything.
   ========================================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const all = DataStore.getBookings();
  const el = id => document.getElementById(id);
  const charts = {};              // keep chart objects so we can destroy & redraw

  /* ---------- Year options (from the data) ---------- */
  const years = [...new Set(all.map(b => +b.date.slice(0, 4)))].sort((a, b) => b - a);
  el("yearSelect").innerHTML = years.map(y => `<option value="${y}">${y}</option>`).join("");
  el("yearSelect").value = Stats.reportYear(all);

  /** Rows for the "breakdown by event type" table + CSV. */
  function typeBreakdown(list) {
    return EVENT_TYPES.map(t => {
      const done = list.filter(b => b.type === t && b.status === "Completed");
      const income = done.reduce((s, b) => s + Number(b.fee), 0);
      const guests = done.reduce((s, b) => s + Number(b.guests || 0), 0);
      return { type: t, jobs: done.length, income, avgFee: done.length ? Math.round(income / done.length) : 0, avgGuests: done.length ? Math.round(guests / done.length) : 0 };
    }).sort((a, b) => b.income - a.income);
  }

  /* ---------- Draw everything for the chosen year ---------- */
  function render() {
    const year = +el("yearSelect").value;
    const list = Stats.inYear(all, year);
    const done = list.filter(b => b.status === "Completed");
    const income = done.reduce((s, b) => s + Number(b.fee), 0);
    const { count, income: monthIncome } = Stats.monthly(all, year);

    // Highlights
    const best = count.indexOf(Math.max(...count));
    el("hIncome").textContent = Fmt.rm(income);
    el("hAvg").textContent = Fmt.rm(done.length ? Math.round(income / done.length) : 0);
    el("hBestMonth").textContent = Math.max(...count) ? `${MONTHS[best]} (${count[best]} jobs)` : "—";
    el("hGuests").textContent = done.reduce((s, b) => s + Number(b.guests || 0), 0).toLocaleString();

    // Remove old charts before drawing new ones
    Object.values(charts).forEach(c => c.destroy());
    if (!window.Chart) return;

    charts.monthly = drawMonthlyChart("monthlyChart", all, year);
    charts.status = drawStatusChart("statusChart", list);

    // Horizontal bar chart: income by event type
    const byType = Stats.incomeByType(list);
    charts.type = new Chart(el("typeChart"), {
      type: "bar",
      data: {
        labels: EVENT_TYPES,
        datasets: [{ label: "Income (RM)", data: byType, backgroundColor: CHART_COLORS.types, borderRadius: 6 }]
      },
      options: {
        indexAxis: "y",
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => " " + Fmt.rm(ctx.raw) } } },
        scales: { x: { beginAtZero: true, ticks: { callback: v => "RM " + v.toLocaleString() }, grid: { color: "#f0ebf3" } }, y: { grid: { display: false } } }
      }
    });

    // Short written insights so the charts are meaningful
    const peakIncome = monthIncome.indexOf(Math.max(...monthIncome));
    el("monthlyInsight").textContent = Math.max(...monthIncome)
      ? `Highest income was in ${MONTHS[peakIncome]} ${year} (${Fmt.rm(monthIncome[peakIncome])}). Bars count every job that was not cancelled; the line counts income from completed jobs only.`
      : `No completed jobs recorded in ${year} yet. Bars show booked (not cancelled) jobs.`;
    const topIdx = byType.indexOf(Math.max(...byType));
    const share = byType.reduce((a, b) => a + b, 0);
    el("typeInsight").textContent = share
      ? `${EVENT_TYPES[topIdx]} brings in the most income (${Math.round(byType[topIdx] / share * 100)}% of completed + confirmed fees in ${year}).`
      : "No income recorded for this year yet.";

    // Breakdown table
    el("typeTable").innerHTML = typeBreakdown(list).map(r => `
      <tr>
        <td><span class="badge badge-type">${r.type}</span></td>
        <td class="text-end">${r.jobs}</td>
        <td class="text-end fw-semibold">${Fmt.rm(r.income)}</td>
        <td class="text-end">${Fmt.rm(r.avgFee)}</td>
        <td class="text-end hide-sm">${r.avgGuests.toLocaleString()}</td>
      </tr>`).join("");
  }

  /* ---------- Events ---------- */
  el("yearSelect").addEventListener("change", render);
  el("downloadSummary").addEventListener("click", () => {
    const year = el("yearSelect").value;
    const rows = typeBreakdown(Stats.inYear(all, year)).map(r => ({
      Year: year, Event_Type: r.type, Completed_Jobs: r.jobs, Income_RM: r.income, Average_Fee_RM: r.avgFee, Average_Guests: r.avgGuests
    }));
    downloadCSV(`cue-and-crowd-summary-${year}.csv`, rows);
  });

  render();
});
