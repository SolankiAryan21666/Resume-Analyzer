const fs = require("fs").promises;
const Resume = require("../../models/Resume");

const extractTextFromPDF = require("../../services/pdfParser");
const extractSkills = require("../../services/skillExtractor");
const analyzeResumeService = require("../../services/resumeAnalysisService");
const generateResumeSuggestions = require("../../services/resumeSuggestionService");
const generateResumeFeedback = require("../../services/resumeFeedbackService");

// Upload a new resume and extract text
const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF file.",
      });
    }

    if (!req.file.path) {
      return res.status(400).json({
        success: false,
        message: "Uploaded file path is missing.",
      });
    }

    // Extract text from uploaded PDF
    const resumeText = await extractTextFromPDF(req.file.path);

    if (!resumeText || !resumeText.trim()) {
      fs.unlink(req.file.path, () => {});

      return res.status(400).json({
        success: false,
        message: "Unable to extract text from the uploaded resume.",
      });
    }

    // Extract skills from text
    const skills = extractSkills(resumeText);

    // Analyze resume content
    const analysisResult = analyzeResumeService(resumeText, skills);

    const resumeSuggestions = generateResumeSuggestions({
      ...analysisResult,
      skills,
    });

    const resumeFeedback = generateResumeFeedback({
      email: analysisResult.email,
      phone: analysisResult.phone,
      github: analysisResult.github,
      linkedin: analysisResult.linkedin,
      education: analysisResult.education,
      experience: analysisResult.experience,
      projects: analysisResult.projects,
      achievements: analysisResult.achievements,
      resumeLength: analysisResult.analysis.resumeLength,
    });

    // Save resume details
    const resume = await Resume.create({
      user: req.user.id,
      originalFileName: req.file.originalname,
      storedFileName: req.file.filename,
      filePath: req.file.path,
      resumeText,

      email: analysisResult.email,
      phone: analysisResult.phone,
      github: analysisResult.github,
      linkedin: analysisResult.linkedin,

      education: analysisResult.education,
      experience: analysisResult.experience,

      projects: analysisResult.projects,
      projectAnalysis: analysisResult.projectAnalysis,
      achievements: analysisResult.achievements,
      suggestions: resumeSuggestions,
      feedback: resumeFeedback,

      analysis: {
        atsScore: 0,
        totalSkills: skills.length,
        matchedSkills: [],
        missingSkills: [],
        resumeSkills: skills,
        resumeLength: analysisResult.analysis.resumeLength,
      },
      status: "parsed",
    });

    const savedResume = await Resume.findById(resume._id);

    // Delete temporary PDF
    try {
      await fs.unlink(req.file.path);
    } catch (error) {
      console.error("Failed to delete uploaded file:", error.message);
    }

    return res.status(201).json({
      success: true,
      message: "Resume uploaded and parsed successfully.",
      data: resume,
    });
  } catch (error) {
    console.error("========= FULL ERROR =========");
    console.error(error);
    console.error(error.stack);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  uploadResume,
};
