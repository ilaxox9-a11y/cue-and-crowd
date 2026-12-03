// reports.js - charts and summary for one year.
// Changing the year in the dropdown redraws everything on the page.

document.addEventListener("DOMContentLoaded", () => {
  const all = DataStore.getBookings();
  const $ = id => document.getElementById(id);
  const charts = {}; // kept so old charts can be destroyed before redrawing

  // year list comes from the data itself, newest first
  const years = [...new Set(all.map(b => +b.date.slice(0, 4)))].sort((a, b) => b - a);
  $("yearSelect").innerHTML = years.map(y => `<option value="${y}">${y}</option>`).join("");
  $("yearSelect").value = Stats.reportYear(all);

  // used by the table and the CSV download
  function typeBreakdown(list) {
    return EVENT_TYPES.map(t => {
      const done = list.filter(b => b.type === t && b.status === "Completed");
      const income = done.reduce((s, b) => s + Number(b.fee), 0);
      const guests = done.reduce((s, b) => s + Number(b.guests || 0), 0);
      return {
        type: t,
        jobs: done.length,
        income,
        avgFee: done.length ? Math.round(income / done.length) : 0,
        avgGuests: done.length ? Math.round(guests / done.length) : 0
      };
    }).sort((a, b) => b.income - a.income);
  }

  function render() {
    const year = +$("yearSelect").value;
    const list = Stats.inYear(all, year);
    const done = list.filter(b => b.status === "Completed");
    const income = done.reduce((s, b) => s + Number(b.fee), 0);
    const { count, income: monthIncome } = Stats.monthly(all, year);

    // highlight cards
    const busiest = count.indexOf(Math.max(...count));
    $("hIncome").textContent = Fmt.rm(income);
    $("hAvg").textContent = Fmt.rm(done.length ? Math.round(income / done.length) : 0);
    $("hBestMonth").textContent = Math.max(...count) ? `${MONTHS[busiest]} (${count[busiest]} jobs)` : "—";
    $("hGuests").textContent = done.reduce((s, b) => s + Number(b.guests || 0), 0).toLocaleString();

    Object.values(charts).forEach(c => c.destroy());

    if (window.Chart) {
      charts.monthly = drawMonthlyChart("monthlyChart", all, year);
      charts.status = drawStatusChart("statusChart", list);

      // horizontal bars read better here because the type names are long
      const byType = Stats.incomeByType(list);
      charts.type = new Chart($("typeChart"), {
        type: "bar",
        data: {
          labels: EVENT_TYPES,
          datasets: [{ label: "Income (RM)", data: byType, backgroundColor: CHART_COLORS.types, borderRadius: 6 }]
        },
        options: {
          indexAxis: "y",
          plugins: {
            legend: { display: false },
            tooltip: { callbacks: { label: ctx => " " + Fmt.rm(ctx.raw) } }
          },
          scales: {
            x: { beginAtZero: true, ticks: { callback: v => "RM " + v.toLocaleString() }, grid: { color: "#f0ebf3" } },
            y: { grid: { display: false } }
          }
        }
      });

      // a short sentence under each chart explaining what it shows
      const peak = monthIncome.indexOf(Math.max(...monthIncome));
      $("monthlyInsight").textContent = Math.max(...monthIncome)
        ? `Highest income was in ${MONTHS[peak]} ${year} (${Fmt.rm(monthIncome[peak])}). Bars count every job that was not cancelled; the line counts income from completed jobs only.`
        : `No completed jobs recorded in ${year} yet. Bars show booked (not cancelled) jobs.`;

      const total = byType.reduce((a, b) => a + b, 0);
      const top = byType.indexOf(Math.max(...byType));
      $("typeInsight").textContent = total
        ? `${EVENT_TYPES[top]} brings in the most income (${Math.round(byType[top] / total * 100)}% of completed + confirmed fees in ${year}).`
        : "No income recorded for this year yet.";
    }

    $("typeTable").innerHTML = typeBreakdown(list).map(r => `
      <tr>
        <td><span class="badge badge-type">${r.type}</span></td>
        <td class="text-end">${r.jobs}</td>
        <td class="text-end fw-semibold">${Fmt.rm(r.income)}</td>
        <td class="text-end">${Fmt.rm(r.avgFee)}</td>
        <td class="text-end hide-sm">${r.avgGuests.toLocaleString()}</td>
      </tr>`).join("");
  }

  $("yearSelect").addEventListener("change", render);

  $("downloadSummary").addEventListener("click", () => {
    const year = $("yearSelect").value;
    const rows = typeBreakdown(Stats.inYear(all, year)).map(r => ({
      Year: year,
      Event_Type: r.type,
      Completed_Jobs: r.jobs,
      Income_RM: r.income,
      Average_Fee_RM: r.avgFee,
      Average_Guests: r.avgGuests
    }));
    downloadCSV(`cue-and-crowd-summary-${year}.csv`, rows);
  });

  render();
});
