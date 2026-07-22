const Resume = require("../../models/Resume");

const generatePDFReport = require("../../services/pdfReportService");
const buildResumeReport = require("../../services/resumeReportService");

// Generate downloadable ATS PDF report
const downloadResumeReport = async (req, res) => {
  try {
    const { resumeId } = req.params;

    const resume = await Resume.findOne({
      _id: resumeId,
      user: req.user.id,
    }).lean();

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found.",
      });
    }

    const report = buildResumeReport(resume);

    const pdfBuffer = await generatePDFReport(report);

    res.setHeader("Content-Type", "application/pdf");

    res.setHeader(
      "Content-Disposition",
      `attachment; filename=ATS_Report_${resume.originalFileName.replace(".pdf", "")}.pdf`,
    );

    return res.send(pdfBuffer);
  } catch (error) {
    console.error("Download Report Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to generate report.",
    });
  }
};

module.exports = {
  downloadResumeReport,
};
