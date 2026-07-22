const PDFDocument = require("pdfkit");

// Adds a new page if the remaining space is insufficient.
const checkPage = (doc, requiredSpace = 80) => {
  if (doc.y + requiredSpace > doc.page.height - 50) {
    doc.addPage();
  }
};

// Draws a divider between report sections.
const drawDivider = (doc) => {
  doc.x = 50;

  // Small spacing before next section
  doc.moveDown(0.2);

  doc.moveTo(50, doc.y).lineTo(545, doc.y).strokeColor("#d1d5db").stroke();

  doc.moveDown(0.1);
};

// Draws the title of each report section.
const drawSectionTitle = (doc, title) => {
  checkPage(doc, 30);

  // Always reset X position before every section
  doc.x = 50;

  doc
    .font("Helvetica-Bold")
    .fontSize(16)
    .fillColor("#1f2937")
    .text(title, 50, doc.y, {
      width: 500,
      align: "left",
    });

  doc.moveDown(0.15);
};

// Draws the report header.
const drawTitle = (doc, report) => {
  checkPage(doc);

  doc
    .font("Helvetica-Bold")
    .fontSize(22)
    .fillColor("#111827")
    .text("Resume ATS Analysis Report", {
      align: "center",
    });

  doc.moveDown(0.8);

  doc
    .font("Helvetica")
    .fontSize(11)
    .fillColor("#6b7280")
    .text(`Generated : ${new Date(report.generatedAt).toLocaleString()}`);

  doc.moveDown(0.8);
};

// Generates ATS score card.
const drawATSScoreCard = (doc, report) => {
  checkPage(doc, 150);

  const atsScore = report.ats.score;

  let result = "";
  let recommendation = "";

  if (atsScore >= 80) {
    result = "Excellent";
    recommendation = "Your resume is highly ATS compatible.";
  } else if (atsScore >= 60) {
    result = "Good";
    recommendation = "Your resume is competitive but can be improved.";
  } else {
    result = "Needs Improvement";
    recommendation = "Your resume requires significant improvements.";
  }

  const startY = doc.y;

  // Card Border
  doc
    .roundedRect(50, startY, 500, 110, 10)
    .lineWidth(1)
    .strokeColor("#d1d5db")
    .stroke();

  // Score
  doc
    .font("Helvetica-Bold")
    .fontSize(28)
    .fillColor("#2563eb")
    .text(`${atsScore}/100`, 50, startY + 15, {
      width: 500,
      align: "center",
    });

  // Result
  doc
    .font("Helvetica-Bold")
    .fontSize(18)
    .fillColor("#111827")
    .text(result, 50, startY + 55, {
      width: 500,
      align: "center",
    });

  // Recommendation
  doc
    .font("Helvetica")
    .fontSize(11)
    .fillColor("#6b7280")
    .text(recommendation, 70, startY + 82, {
      width: 460,
      align: "center",
    });

  // Move cursor below card
  doc.y = startY + 125;
};

// Displays detailed ATS score breakdown.
const drawScoreBreakdown = (doc, report) => {
  drawDivider(doc);
  drawSectionTitle(doc, "Score Breakdown");

  doc.font("Helvetica-Bold").fontSize(11).fillColor("#111827");

  const startX = 60;
  const scoreX = 470;

  // Header
  doc.text("Category", startX, doc.y, {
    width: 300,
  });

  doc.text("Score", scoreX, doc.y - 13, {
    width: 70,
    align: "right",
  });

  doc.moveDown(0.3);

  doc.moveTo(startX, doc.y).lineTo(540, doc.y).strokeColor("#d1d5db").stroke();

  doc.moveDown(0.4);

  const rows = [
    ["Skills", `${report.ats.breakdown.skills}/40`],
    ["Projects", `${report.ats.breakdown.projects}/20`],
    ["Resume Length", `${report.ats.breakdown.resumeLength}/10`],
    ["Contact Information", `${report.ats.breakdown.contact}/10`],
    ["GitHub Profile", `${report.ats.breakdown.github}/5`],
    ["LinkedIn Profile", `${report.ats.breakdown.linkedin}/5`],
    ["Education", `${report.ats.breakdown.education}/5`],
    ["Experience", `${report.ats.breakdown.experience}/5`],
  ];

  rows.forEach(([category, score]) => {
    checkPage(doc, 20);

    const y = doc.y;

    doc
      .font("Helvetica")
      .fontSize(11)
      .fillColor("#374151")
      .text(category, startX, y, {
        width: 320,
      });

    doc.font("Helvetica-Bold").fillColor("#111827").text(score, scoreX, y, {
      width: 70,
      align: "right",
    });

    doc.y = y + 18;
  });

  doc.moveDown(0.7);
};

// Displays extracted contact information.
const drawContactSection = (doc, report) => {
  drawDivider(doc);

  drawSectionTitle(doc, "Contact Information");

  doc.x = 50;

  const contact = [
    ["Email", report.contact.email || "-"],
    ["Phone", report.contact.phone || "-"],
    ["GitHub", report.contact.github || "-"],
    ["LinkedIn", report.contact.linkedin || "-"],
  ];

  contact.forEach(([label, value]) => {
    checkPage(doc, 18);

    const y = doc.y;

    doc
      .font("Helvetica-Bold")
      .fontSize(11)
      .fillColor("#111827")
      .text(`${label}:`, 60, y, {
        width: 80,
      });

    doc
      .font("Helvetica")
      .fontSize(11)
      .fillColor("#4b5563")
      .text(value, 150, y, {
        width: 360,
      });

    doc.y = y + 18;
  });

  doc.moveDown(0.4);
};

// Displays matched and missing skills.
const drawSkillsSection = (doc, report) => {
  drawDivider(doc);

  drawSectionTitle(doc, "Skills Analysis");

  doc.x = 50;

  checkPage(doc, 30 + report.skills.matched.length * 18);

  doc
    .font("Helvetica-Bold")
    .fontSize(13)
    .fillColor("#16a34a")
    .text("Matched Skills");

  if (report.skills.matched.length === 0) {
    doc
      .font("Helvetica")
      .fontSize(11)
      .fillColor("#6b7280")
      .text("No matching skills found.");
  } else {
    doc.font("Helvetica").fontSize(11).fillColor("#111827");

    report.skills.matched.forEach((skill) => {
      checkPage(doc, 18);
      doc.text(`• ${skill}`);
    });
  }

  // Small spacing before next section
  doc.moveDown(0.2);

  checkPage(doc, 30 + report.skills.missing.length * 18);

  doc
    .font("Helvetica-Bold")
    .fontSize(13)
    .fillColor("#dc2626")
    .text("Missing Skills");

  if (report.skills.missing.length === 0) {
    doc
      .font("Helvetica")
      .fontSize(11)
      .fillColor("#16a34a")
      .text("Excellent! No missing skills.");
  } else {
    doc.font("Helvetica").fontSize(11).fillColor("#111827");

    report.skills.missing.forEach((skill) => {
      checkPage(doc, 18);
      doc.text(`• ${skill}`);
    });
  }
  // small spacing before next section
  doc.moveDown(0.2);
};

// Displays project statistics and summary.
const drawProjectSection = (doc, report) => {
  drawDivider(doc);

  checkPage(doc, 170);

  drawSectionTitle(doc, "Project Analysis");

  // ---------------- Overall Rating ----------------

  const isProjectStrong =
    report.projectAnalysis.strongProjects >=
    report.projectAnalysis.weakProjects;

  const projectRating = isProjectStrong ? "Good" : "Needs Improvement";

  const projectSummary = isProjectStrong
    ? "Your resume contains well-structured technical projects with relevant technologies."
    : "Consider improving project descriptions and adding more technologies.";

  doc
    .font("Helvetica-Bold")
    .fontSize(12)
    .fillColor("#2563eb")
    .text(`Overall Rating : ${projectRating}`);

  doc.moveDown(0.5);

  // ---------------- Statistics ----------------

  const projectStats = [
    ["Total Projects", report.projectAnalysis.totalProjects],
    ["Strong Projects", report.projectAnalysis.strongProjects],
    ["Weak Projects", report.projectAnalysis.weakProjects],
    [
      "Average Technologies / Project",
      report.projectAnalysis.averageTechnologies,
    ],
  ];

  projectStats.forEach(([title, value]) => {
    checkPage(doc, 20);

    doc
      .font("Helvetica-Bold")
      .fontSize(11)
      .fillColor("#111827")
      .text(`${title}:`, {
        continued: true,
      });

    doc.font("Helvetica").fillColor("#4b5563").text(` ${value}`);
  });

  doc.moveDown(0.4);

  // ---------------- Summary Box ----------------

  checkPage(doc, 80);

  const summaryY = doc.y;

  doc.roundedRect(55, summaryY, 490, 60, 6).strokeColor("#d1d5db").stroke();

  doc
    .font("Helvetica-Bold")
    .fontSize(12)
    .fillColor("#1f2937")
    .text("Summary", 70, summaryY + 8);

  doc
    .font("Helvetica")
    .fontSize(10)
    .fillColor("#4b5563")
    .text(projectSummary, 70, summaryY + 24, {
      width: 450,
      align: "left",
    });

  doc.y = summaryY + 65;
};

// Displays resume feedback.
const drawFeedbackSection = (doc, report) => {
  drawDivider(doc);

  drawSectionTitle(doc, "Resume Feedback");

  doc.x = 50;

  Object.entries(report.feedback).forEach(([section, value]) => {
    checkPage(doc, 48);

    doc
      .font("Helvetica-Bold")
      .fontSize(11)
      .fillColor("#111827")
      .text(section.replace(/([A-Z])/g, " $1").trim());

    doc
      .font("Helvetica-Bold")
      .fontSize(10)
      .fillColor("#2563eb")
      .text(`Status : ${value.status}`);

    doc
      .font("Helvetica")
      .fontSize(10)
      .fillColor("#6b7280")
      .text(`Reason : ${value.reason}`);

    doc.moveDown(0.25);
  });

  doc.moveDown(0.3);
};

// Displays recommended skills.
const drawRecommendedSkillsSection = (doc, report) => {
  drawDivider(doc);

  drawSectionTitle(doc, "Recommended Skills");

  doc.x = 50;

  checkPage(doc, 30 + report.recommendations.skills.length * 18);

  if (
    !report.recommendations.skills ||
    report.recommendations.skills.length === 0
  ) {
    doc
      .font("Helvetica")
      .fontSize(11)
      .fillColor("#6b7280")
      .text("No recommended skills.");
  } else {
    doc.font("Helvetica").fontSize(11).fillColor("#111827");

    report.recommendations.skills.forEach((skill) => {
      checkPage(doc, 18);
      doc.text(`• ${skill}`);
    });
  }

  doc.moveDown(0.3);
};

// Displays improvement suggestions.
const drawSuggestionsSection = (doc, report) => {
  drawDivider(doc);

  drawSectionTitle(doc, "Suggestions");

  doc.x = 50;

  checkPage(doc, 40 + report.recommendations.suggestions.length * 18);

  if (
    !report.recommendations.suggestions ||
    report.recommendations.suggestions.length === 0
  ) {
    doc
      .font("Helvetica")
      .fontSize(11)
      .fillColor("#6b7280")
      .text("No suggestions available.");
  } else {
    doc.font("Helvetica").fontSize(11).fillColor("#111827");

    report.recommendations.suggestions.forEach((suggestion) => {
      checkPage(doc, 22);

      doc.text(`• ${suggestion}`, {
        width: 470,
        lineGap: 2,
      });

      // Small spacing before next section
      doc.moveDown(0.2);
    });
  }

  doc.moveDown(0.5);
};

// Generates the complete PDF report.
const generatePDFReport = (report) => {
  const doc = new PDFDocument({
    margin: 50,
    size: "A4",
  });

  const buffers = [];

  doc.on("data", (chunk) => {
    buffers.push(chunk);
  });

  return new Promise((resolve) => {
    doc.on("end", () => {
      resolve(Buffer.concat(buffers));
    });

    drawTitle(doc, report);

    drawATSScoreCard(doc, report);

    drawScoreBreakdown(doc, report);

    drawContactSection(doc, report);

    drawSkillsSection(doc, report);

    drawProjectSection(doc, report);

    drawFeedbackSection(doc, report);

    drawRecommendedSkillsSection(doc, report);

    drawSuggestionsSection(doc, report);

    doc.end();
  });
};

module.exports = generatePDFReport;
