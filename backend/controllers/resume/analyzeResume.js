const Resume = require("../../models/Resume");

const { calculateATSScore } = require("../../utils/analysisService");

const extractSkills = require("../../services/skillExtractor");
const generateResumeFeedback = require("../../services/resumeFeedbackService");
const generateResumeSuggestions = require("../../services/resumeSuggestionService");

// Save job description for a resume
const addJobDescription = async (req, res) => {
  try {
    const { resumeId } = req.params;
    const { jobDescription } = req.body;

    const trimmedJobDescription = jobDescription?.trim();

    if (trimmedJobDescription.length > 10000) {
      return res.status(400).json({
        success: false,
        message: "Job Description is too large.",
      });
    }

    if (!resumeId || !trimmedJobDescription) {
      return res.status(400).json({
        success: false,
        message: "Resume ID and Job Description are required.",
      });
    }

    if (trimmedJobDescription.length < 100) {
      return res.status(400).json({
        success: false,
        message: "Job Description should contain at least 100 characters.",
      });
    }

    const resume = await Resume.findOne({
      _id: resumeId,
      user: req.user.id,
    });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found.",
      });
    }

    if (!Array.isArray(resume.analysis.resumeSkills)) {
      resume.analysis.resumeSkills = [];
    }

    resume.jobDescription = trimmedJobDescription;

    resume.jobSkills = extractSkills(trimmedJobDescription);

    await resume.save({ validateModifiedOnly: true });

    return res.status(200).json({
      success: true,
      message: "Job Description saved successfully.",
      resume,
    });
  } catch (error) {
    console.error("Add Job Description Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Analyze resume against stored job description
const analyzeResume = async (req, res) => {
  try {
    const { resumeId } = req.params;

    const resume = await Resume.findOne({
      _id: resumeId,
      user: req.user.id,
    });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found.",
      });
    }

    if (!resume.jobDescription.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please add a Job Description before analyzing the resume.",
      });
    }

    const result = calculateATSScore(
      resume.analysis.resumeSkills || [],
      resume.jobDescription,
      resume.projects,
      resume.analysis.resumeLength,
      resume.email,
      resume.phone,
      resume.github,
      resume.linkedin,
      resume.education,
      resume.experience,
    );

    const recommendedSkills = result.missingSkills.slice(0, 5);

    const resumeSuggestions = generateResumeSuggestions({
      email: resume.email,
      phone: resume.phone,
      github: resume.github,
      linkedin: resume.linkedin,

      education: resume.education,
      experience: resume.experience,

      projects: resume.projects,
      projectAnalysis: resume.projectAnalysis,

      skills: resume.analysis.resumeSkills,

      analysis: {
        resumeLength: resume.analysis.resumeLength,
      },

      atsScore: result.atsScore,
      matchedSkills: result.matchedSkills,
      missingSkills: result.missingSkills,
      recommendedSkills,
    });

    const feedback = generateResumeFeedback({
      email: resume.email,
      phone: resume.phone,
      github: resume.github,
      linkedin: resume.linkedin,
      education: resume.education,
      experience: resume.experience,
      achievements: resume.achievements,
      projects: resume.projects,
      resumeLength: resume.analysis.resumeLength,
    });

    const updatedResume = await Resume.findByIdAndUpdate(
      resumeId,
      {
        $set: {
          "analysis.atsScore": result.atsScore,
          "analysis.skillScore": result.skillScore,
          "analysis.projectScore": result.projectScore,
          "analysis.resumeLengthScore": result.resumeLengthScore,
          "analysis.contactScore": result.contactScore,
          "analysis.githubScore": result.githubScore,
          "analysis.linkedinScore": result.linkedinScore,
          "analysis.educationScore": result.educationScore,
          "analysis.experienceScore": result.experienceScore,

          "analysis.totalSkills": result.jdSkills.length,
          "analysis.matchedSkills": result.matchedSkills,
          "analysis.missingSkills": result.missingSkills,
          "analysis.resumeSkills": resume.analysis.resumeSkills,

          recommendedSkills,
          feedback: feedback,
          suggestions: resumeSuggestions,

          matchScore: result.atsScore,
          status: "analyzed",
        },
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    return res.status(200).json({
      success: true,
      analysis: {
        atsScore: updatedResume.analysis.atsScore,
        skillScore: updatedResume.analysis.skillScore,
        projectScore: updatedResume.analysis.projectScore,
        resumeLengthScore: updatedResume.analysis.resumeLengthScore,

        matchedSkills: updatedResume.analysis.matchedSkills,
        missingSkills: updatedResume.analysis.missingSkills,
        totalSkills: updatedResume.analysis.totalSkills,

        education: updatedResume.education,
        experience: updatedResume.experience,
        email: updatedResume.email,
        phone: updatedResume.phone,
        github: updatedResume.github,
        linkedin: updatedResume.linkedin,

        resumeSkills: updatedResume.analysis.resumeSkills,
        feedback: updatedResume.feedback,
      },
    });
  } catch (error) {
    console.error("Analyze Resume Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getResumeAnalysis = async (req, res) => {
  try {
    const { resumeId } = req.params;

    const resume = await Resume.findOne({
      _id: resumeId,
      user: req.user.id,
    }).lean();

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found",
      });
    }

    const { analysis } = resume;

    return res.status(200).json({
      success: true,
      message: "Resume analysis retrieved successfully.",
      analysis: {
        atsScore: analysis.atsScore,

        scoreBreakdown: {
          skillScore: analysis.skillScore,
          projectScore: analysis.projectScore,
          resumeLengthScore: analysis.resumeLengthScore,
          contactScore: analysis.contactScore,
          githubScore: analysis.githubScore,
          linkedinScore: analysis.linkedinScore,
          educationScore: analysis.educationScore,
          experienceScore: analysis.experienceScore,
        },

        matchedSkills: analysis.matchedSkills,
        missingSkills: analysis.missingSkills,
        totalSkills: analysis.totalSkills,
        resumeSkills: analysis.resumeSkills,

        education: resume.education,
        experience: resume.experience,

        email: resume.email,
        phone: resume.phone,
        github: resume.github,
        linkedin: resume.linkedin,

        resumeLength: analysis.resumeLength,

        projects: resume.projects,
        projectAnalysis: resume.projectAnalysis,

        achievements: resume.achievements,

        recommendedSkills: resume.recommendedSkills,

        suggestions: resume.suggestions,

        status: resume.status,
      },
    });
  } catch (error) {
    console.error("Get Resume Analysis Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  addJobDescription,
  analyzeResume,
  getResumeAnalysis,
};
