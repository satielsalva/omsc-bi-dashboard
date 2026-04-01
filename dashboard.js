/* dashboard.js — OMSC Enrollment BI Dashboard */

let activeSemester = "All";
let enrollmentChart, programChart, retentionChart;

/* ── Helpers ── */
function totalEnrollment(semester) {
  return OMSC_DATA.campuses.reduce((sum, c) => {
    if (semester === "All") {
      return sum + OMSC_DATA.semesters.reduce((s2, sem) => s2 + OMSC_DATA.enrollment[c][sem], 0);
    }
    return sum + OMSC_DATA.enrollment[c][semester];
  }, 0);
}

function avgRetention(semester) {
  const sems = semester === "All" ? OMSC_DATA.semesters : [semester];
  let total = 0, count = 0;
  OMSC_DATA.campuses.forEach(c => {
    sems.forEach(s => { total += OMSC_DATA.retention[c][s]; count++; });
  });
  return (total / count).toFixed(1);
}

function topCampus(semester) {
  let best = "", bestVal = 0;
  OMSC_DATA.campuses.forEach(c => {
    const val = semester === "All"
      ? OMSC_DATA.semesters.reduce((s, sem) => s + OMSC_DATA.enrollment[c][sem], 0)
      : OMSC_DATA.enrollment[c][semester];
    if (val > bestVal) { bestVal = val; best = c; }
  });
  return { name: best, value: bestVal };
}

/* ── KPI Update ── */
function updateKPIs(semester) {
  const total = totalEnrollment(semester);
  const ret = avgRetention(semester);
  const drop = (100 - parseFloat(ret)).toFixed(1);
  const top = topCampus(semester);

  document.getElementById("kpi-total").textContent = total.toLocaleString();
  document.getElementById("kpi-retention").textContent = ret + "%";
  document.getElementById("kpi-dropout").textContent = drop + "%";
  document.getElementById("kpi-top").textContent = top.name.split(" ")[0];
  document.getElementById("kpi-top-val").textContent = top.value.toLocaleString() + " enrolled";
}

/* ── Chart 1: Enrollment per campus per semester (grouped bar) ── */
function buildEnrollmentChart(semester) {
  const ctx = document.getElementById("enrollmentChart").getContext("2d");

  const labels = semester === "All" ? OMSC_DATA.campuses : OMSC_DATA.campuses;
  const sems = semester === "All" ? OMSC_DATA.semesters : [semester];

  const semColors = ["#1A56A0", "#C89B3C", "#2E8B57"];

  const datasets = sems.map((sem, i) => ({
    label: sem,
    data: OMSC_DATA.campuses.map(c => OMSC_DATA.enrollment[c][sem]),
    backgroundColor: semColors[i] + "CC",
    borderColor: semColors[i],
    borderWidth: 1.5,
    borderRadius: 5,
  }));

  if (enrollmentChart) enrollmentChart.destroy();
  enrollmentChart = new Chart(ctx, {
    type: "bar",
    data: { labels: OMSC_DATA.campuses, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { position: "bottom", labels: { font: { family: "DM Sans", size: 12 }, boxWidth: 12, padding: 16 } },
        tooltip: { titleFont: { family: "DM Sans" }, bodyFont: { family: "DM Sans" } }
      },
      scales: {
        x: { grid: { display: false }, ticks: { font: { family: "DM Sans", size: 11 } } },
        y: { grid: { color: "rgba(0,0,0,0.06)" }, ticks: { font: { family: "DM Sans", size: 11 } } }
      }
    }
  });
}

/* ── Chart 2: Program breakdown (doughnut for selected campus) ── */
let activeProgramCampus = "Main Campus";

function buildProgramChart(campus) {
  const ctx = document.getElementById("programChart").getContext("2d");
  const idx = OMSC_DATA.campuses.indexOf(campus);
  const shares = OMSC_DATA.programShare[campus];

  const progColors = ["#1A56A0","#2E8B57","#C89B3C","#C0392B","#7B3FA0","#1A8FA0","#D4831A","#6B7280"];

  if (programChart) programChart.destroy();
  programChart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: OMSC_DATA.programs,
      datasets: [{
        data: shares,
        backgroundColor: progColors,
        borderWidth: 2,
        borderColor: "#fff",
        hoverOffset: 6
      }]
    },
    options: {
      responsive: true,
      cutout: "62%",
      plugins: {
        legend: { position: "right", labels: { font: { family: "DM Sans", size: 11 }, boxWidth: 10, padding: 10 } },
        tooltip: {
          titleFont: { family: "DM Sans" }, bodyFont: { family: "DM Sans" },
          callbacks: { label: ctx => ` ${ctx.label}: ${ctx.parsed}%` }
        }
      }
    }
  });

  document.getElementById("program-campus-label").textContent = campus;
}

function buildProgramButtons() {
  const wrap = document.getElementById("program-campus-btns");
  wrap.innerHTML = "";
  OMSC_DATA.campuses.forEach(c => {
    const btn = document.createElement("button");
    btn.className = "filter-btn" + (c === activeProgramCampus ? " active" : "");
    btn.textContent = c.replace(" Campus", "");
    btn.onclick = () => {
      activeProgramCampus = c;
      document.querySelectorAll("#program-campus-btns .filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      buildProgramChart(c);
    };
    wrap.appendChild(btn);
  });
}

/* ── Chart 3: Retention & dropout line chart ── */
function buildRetentionChart(semester) {
  const ctx = document.getElementById("retentionChart").getContext("2d");
  const sems = semester === "All" ? OMSC_DATA.semesters : [semester];

  const datasets = OMSC_DATA.campuses.map(c => ({
    label: c,
    data: sems.map(s => OMSC_DATA.retention[c][s]),
    borderColor: OMSC_DATA.colors[c],
    backgroundColor: OMSC_DATA.colors[c] + "22",
    pointBackgroundColor: OMSC_DATA.colors[c],
    pointRadius: 5,
    pointHoverRadius: 7,
    borderWidth: 2,
    tension: 0.35,
    fill: false,
  }));

  if (retentionChart) retentionChart.destroy();
  retentionChart = new Chart(ctx, {
    type: "line",
    data: { labels: sems, datasets },
    options: {
      responsive: true,
      plugins: {
        legend: { position: "bottom", labels: { font: { family: "DM Sans", size: 11 }, boxWidth: 12, padding: 14 } },
        tooltip: {
          titleFont: { family: "DM Sans" }, bodyFont: { family: "DM Sans" },
          callbacks: { label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.y}% retention` }
        }
      },
      scales: {
        x: { grid: { display: false }, ticks: { font: { family: "DM Sans", size: 11 } } },
        y: {
          min: 65, max: 100,
          grid: { color: "rgba(0,0,0,0.06)" },
          ticks: { font: { family: "DM Sans", size: 11 }, callback: v => v + "%" }
        }
      }
    }
  });
}

/* ── Campus Comparison Table ── */
function buildCompareTable(semester) {
  const tbody = document.querySelector("#compareTable tbody");
  tbody.innerHTML = "";

  const sems = semester === "All" ? OMSC_DATA.semesters : [semester];
  const maxEnroll = Math.max(...OMSC_DATA.campuses.map(c =>
    sems.reduce((s, sem) => s + OMSC_DATA.enrollment[c][sem], 0)
  ));

  OMSC_DATA.campuses.forEach(campus => {
    const total = sems.reduce((s, sem) => s + OMSC_DATA.enrollment[campus][sem], 0);
    const ret = (sems.reduce((s, sem) => s + OMSC_DATA.retention[campus][sem], 0) / sems.length).toFixed(1);
    const drop = (100 - parseFloat(ret)).toFixed(1);
    const pct = ((total / maxEnroll) * 100).toFixed(0);
    const color = OMSC_DATA.colors[campus];

    const topProgramIdx = OMSC_DATA.programShare[campus].indexOf(Math.max(...OMSC_DATA.programShare[campus]));
    const topProgram = OMSC_DATA.programs[topProgramIdx];

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><span class="campus-dot" style="background:${color}"></span>${campus}</td>
      <td><strong>${total.toLocaleString()}</strong></td>
      <td class="bar-cell">
        <div class="bar-bg"><div class="bar-fill" style="width:${pct}%;background:${color}"></div></div>
        <span style="font-size:11px;color:#6B7280;margin-top:2px;display:block">${pct}% of max</span>
      </td>
      <td><span class="trend-up">▲ ${ret}%</span></td>
      <td><span class="trend-down">▼ ${drop}%</span></td>
      <td style="font-size:12px;color:#6B7280">${topProgram}</td>
    `;
    tbody.appendChild(tr);
  });
}

/* ── Semester Filter ── */
function buildSemesterFilters() {
  const wrap = document.getElementById("semester-filters");
  const options = ["All", ...OMSC_DATA.semesters];
  wrap.innerHTML = "";

  options.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "filter-btn" + (opt === activeSemester ? " active" : "");
    btn.textContent = opt;
    btn.onclick = () => {
      activeSemester = opt;
      document.querySelectorAll("#semester-filters .filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      refreshDashboard();
    };
    wrap.appendChild(btn);
  });
}

function refreshDashboard() {
  const sem = activeSemester === "All" ? "All" : activeSemester;
  updateKPIs(sem);
  buildEnrollmentChart(sem);
  buildRetentionChart(sem);
  buildCompareTable(sem);
}

/* ── Init ── */
document.addEventListener("DOMContentLoaded", () => {
  buildSemesterFilters();
  buildProgramButtons();
  refreshDashboard();
  buildProgramChart(activeProgramCampus);

  // update year
  document.getElementById("footer-year").textContent = new Date().getFullYear();
});
