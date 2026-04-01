const OMSC_DATA = {
  campuses: ["Main Campus", "San Jose", "Murtha", "Sablayan", "Mamburao", "Lubang"],
  semesters: ["1st Semester", "2nd Semester", "Summer Term"],
  programs: ["BS Information Technology", "BS Education", "BS Agriculture", "BS Criminology", "BS Nursing", "BS Business Admin", "BS Engineering", "AB Communication"],

  // Enrollment count per campus per semester
  enrollment: {
    "Main Campus":  { "1st Semester": 1840, "2nd Semester": 1710, "Summer Term": 620 },
    "San Jose":     { "1st Semester": 1320, "2nd Semester": 1240, "Summer Term": 410 },
    "Murtha":       { "1st Semester":  780, "2nd Semester":  720, "Summer Term": 210 },
    "Sablayan":     { "1st Semester":  950, "2nd Semester":  890, "Summer Term": 270 },
    "Mamburao":     { "1st Semester": 1100, "2nd Semester": 1020, "Summer Term": 340 },
    "Lubang":       { "1st Semester":  560, "2nd Semester":  510, "Summer Term": 150 },
  },

  // Program breakdown per campus (percentage share)
  programShare: {
    "Main Campus":  [18, 20, 8, 14, 12, 15, 7, 6],
    "San Jose":     [14, 25, 10, 16, 10, 14, 5, 6],
    "Murtha":       [10, 30, 18, 12, 6,  14, 4, 6],
    "Sablayan":     [12, 22, 20, 14, 8,  13, 5, 6],
    "Mamburao":     [16, 24, 12, 15, 10, 13, 6, 4],
    "Lubang":       [11, 28, 16, 13, 7,  15, 4, 6],
  },

  // Retention rate per campus per semester (%)
  retention: {
    "Main Campus":  { "1st Semester": 92, "2nd Semester": 89, "Summer Term": 85 },
    "San Jose":     { "1st Semester": 89, "2nd Semester": 86, "Summer Term": 82 },
    "Murtha":       { "1st Semester": 85, "2nd Semester": 82, "Summer Term": 78 },
    "Sablayan":     { "1st Semester": 87, "2nd Semester": 84, "Summer Term": 79 },
    "Mamburao":     { "1st Semester": 90, "2nd Semester": 87, "Summer Term": 83 },
    "Lubang":       { "1st Semester": 83, "2nd Semester": 80, "Summer Term": 74 },
  },

  // Dropout rate is derived: 100 - retention
  colors: {
    "Main Campus": "#1A56A0",
    "San Jose":    "#2E8B57",
    "Murtha":      "#C0392B",
    "Sablayan":    "#D4831A",
    "Mamburao":    "#7B3FA0",
    "Lubang":      "#1A8FA0",
  }
};
