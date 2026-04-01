# OMSC Enrollment BI Dashboard

A Business Intelligence dashboard for **Occidental Mindoro State College** tracking student enrollment across **6 campuses** and **3 semesters**.

Built with plain HTML, CSS, and JavaScript — no build tools required.

---

## Live Features

| View | Description |
|---|---|
| **KPI Strip** | Total enrollment, avg. retention, avg. dropout, top campus |
| **Enrollment Chart** | Grouped bar chart per campus per semester |
| **Program Breakdown** | Doughnut chart showing program share per campus |
| **Retention & Dropout Trends** | Multi-line chart across all campuses |
| **Campus Comparison Table** | Side-by-side ranking with bar indicators |

### Campuses Covered
- Main Campus (HQ)
- San Jose
- Murtha
- Sablayan
- Mamburao
- Lubang

### Semesters
- 1st Semester
- 2nd Semester
- Summer Term

---

## How to Run Locally

### Option A — Just open the file (simplest)
```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/omsc-bi-dashboard.git
cd omsc-bi-dashboard

# Open index.html directly in your browser
open index.html        # macOS
start index.html       # Windows
xdg-open index.html    # Linux
```

### Option B — Use a local server (recommended)
```bash
# Python 3
python -m http.server 8080

# Then open: http://localhost:8080
```

---

## How to Push to GitHub

1. Create a new repository on [github.com](https://github.com/new) named `omsc-bi-dashboard`

2. In your terminal:
```bash
git init
git add .
git commit -m "Initial commit — OMSC BI Dashboard"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/omsc-bi-dashboard.git
git push -u origin main
```

3. *(Optional)* Enable **GitHub Pages** for a live URL:
   - Go to your repo → Settings → Pages
   - Source: `Deploy from a branch` → `main` → `/ (root)`
   - Your dashboard will be live at: `https://YOUR_USERNAME.github.io/omsc-bi-dashboard`

---

## Project Structure

```
omsc-bi-dashboard/
├── index.html          ← Main dashboard page
├── css/
│   └── style.css       ← All styles (OMSC navy & gold theme)
├── js/
│   └── dashboard.js    ← Chart rendering, filters, KPI logic
├── data/
│   └── enrollment.js   ← Simulated enrollment data
└── README.md
```

---

## Customizing the Data

Edit `data/enrollment.js` to plug in real data:

```js
enrollment: {
  "Main Campus": { "1st Semester": 1840, "2nd Semester": 1710, "Summer Term": 620 },
  // ... add real numbers here
}
```

---

## Tech Stack

| Tool | Purpose |
|---|---|
| HTML5 / CSS3 | Layout & styling |
| Vanilla JavaScript | Logic & interactivity |
| [Chart.js v4](https://www.chartjs.org/) | All charts (loaded via CDN) |
| Google Fonts | Fraunces (display) + DM Sans (body) |

No frameworks, no build step, no npm install needed.

---

## Academic Note

> All enrollment figures in this project are **simulated** for academic/demonstration purposes.  
> This dashboard was built as a Final Activity output for a Business Intelligence course.

---

*Occidental Mindoro State College · BI Solution Project*
