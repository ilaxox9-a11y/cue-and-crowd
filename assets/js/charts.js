// charts.js
// Chart.js setup + the calculations behind the charts.
// Dashboard and Reports both use this file so their numbers always match.

const CHART_COLORS = {
  plum: "#3b1f4a",
  plumLight: "rgba(59, 31, 74, 0.75)",
  gold: "#e0b44c",
  status: { Confirmed: "#4a78c2", Pending: "#e0b44c", Completed: "#2f9a62", Cancelled: "#c94a4a" },
  types: ["#3b1f4a", "#6d4a85", "#9c7bb3", "#e0b44c", "#c8913a", "#8aa0b8"]
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// same font and tooltip look for every chart
if (window.Chart) {
  Chart.defaults.font.family = "Poppins, system-ui, sans-serif";
  Chart.defaults.color = "#6c6475";
  Chart.defaults.plugins.legend.labels.usePointStyle = true;
  Chart.defaults.plugins.tooltip.backgroundColor = "#26122f";
  Chart.defaults.plugins.tooltip.padding = 10;
  Chart.defaults.maintainAspectRatio = false;
}

const Stats = {
  inYear(bookings, year) {
    return bookings.filter(b => b.date.startsWith(String(year)));
  },

  // Use this year, but if it has hardly any data fall back to the
  // latest year that does (so the demo still looks right later on).
  reportYear(bookings) {
    const now = new Date().getFullYear();
    if (this.inYear(bookings, now).length >= 5) return now;
    const years = [...new Set(bookings.map(b => +b.date.slice(0, 4)))].filter(y => y <= now).sort();
    return years.length ? years[years.length - 1] : now;
  },

  // bookings per month (not cancelled) and income per month (completed only)
  monthly(bookings, year) {
    const count = Array(12).fill(0);
    const income = Array(12).fill(0);
    this.inYear(bookings, year).forEach(b => {
      const m = +b.date.slice(5, 7) - 1;
      if (b.status !== "Cancelled") count[m]++;
      if (b.status === "Completed") income[m] += Number(b.fee);
    });
    return { count, income };
  },

  byStatus(bookings) {
    return STATUSES.map(s => bookings.filter(b => b.status === s).length);
  },

  // completed + confirmed fees, cancelled and pending are left out
  incomeByType(bookings) {
    return EVENT_TYPES.map(t => bookings
      .filter(b => b.type === t && (b.status === "Completed" || b.status === "Confirmed"))
      .reduce((sum, b) => sum + Number(b.fee), 0));
  },

  topClients(bookings, clients, limit = 5) {
    return clients
      .map(c => {
        const jobs = bookings.filter(b => b.clientId === c.id && b.status === "Completed");
        return { ...c, jobs: jobs.length, income: jobs.reduce((s, b) => s + Number(b.fee), 0) };
      })
      .sort((a, b) => b.income - a.income)
      .slice(0, limit);
  }
};

// Bar = number of bookings, line = income. Two y-axes because the
// numbers are on very different scales (5 jobs vs RM 5,000).
function drawMonthlyChart(canvasId, bookings, year) {
  const { count, income } = Stats.monthly(bookings, year);

  return new Chart(document.getElementById(canvasId), {
    data: {
      labels: MONTHS,
      datasets: [
        { type: "bar", label: "Bookings", data: count, backgroundColor: CHART_COLORS.plumLight, borderRadius: 6, yAxisID: "y", order: 2 },
        { type: "line", label: "Income (RM)", data: income, borderColor: CHART_COLORS.gold, backgroundColor: CHART_COLORS.gold,
          tension: 0.35, pointRadius: 4, pointHoverRadius: 7, borderWidth: 3, yAxisID: "y1", order: 1 }
      ]
    },
    options: {
      interaction: { mode: "index", intersect: false },
      scales: {
        y: { beginAtZero: true, ticks: { precision: 0 }, title: { display: true, text: "Bookings" }, grid: { color: "#f0ebf3" } },
        y1: {
          beginAtZero: true, position: "right", grid: { drawOnChartArea: false },
          title: { display: true, text: "Income (RM)" },
          ticks: { callback: v => "RM " + v.toLocaleString() }
        },
        x: { grid: { display: false } }
      },
      plugins: {
        tooltip: {
          callbacks: {
            label: ctx => ctx.dataset.yAxisID === "y1" ? " Income: " + Fmt.rm(ctx.raw) : " Bookings: " + ctx.raw
          }
        }
      }
    }
  });
}

// Doughnut of booking status. Clicking a slice opens the Bookings page
// already filtered to that status.
function drawStatusChart(canvasId, bookings) {
  return new Chart(document.getElementById(canvasId), {
    type: "doughnut",
    data: {
      labels: STATUSES,
      datasets: [{
        data: Stats.byStatus(bookings),
        backgroundColor: STATUSES.map(s => CHART_COLORS.status[s]),
        borderWidth: 3,
        borderColor: "#fff",
        hoverOffset: 8
      }]
    },
    options: {
      cutout: "65%",
      onClick: (evt, items) => {
        if (items.length) location.href = "bookings.html?status=" + STATUSES[items[0].index];
      },
      onHover: (evt, items) => {
        evt.native.target.style.cursor = items.length ? "pointer" : "default";
      },
      plugins: {
        legend: { position: "bottom" },
        tooltip: {
          callbacks: {
            label: ctx => {
              const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
              return ` ${ctx.label}: ${ctx.raw} (${Math.round(ctx.raw / total * 100)}%)`;
            },
            footer: () => "Click to see these bookings"
          }
        }
      }
    }
  });
}
