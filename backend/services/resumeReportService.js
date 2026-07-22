// Builds a structured report object for PDF generation.
const buildResumeReport = (resume) => {
  return {
    // Report generation timestamp
    generatedAt: new Date(),

    contact: {
      email: resume.email,
      phone: resume.phone,
      github: resume.github,
      linkedin: resume.linkedin,
    },

    // ATS score and category-wise breakdown
    ats: {
      score: resume.analysis.atsScore,

      breakdown: {
        skills: resume.analysis.skillScore,
        projects: resume.analysis.projectScore,
        resumeLength: resume.analysis.resumeLengthScore,
        contact: resume.analysis.contactScore,
        github: resume.analysis.githubScore,
        linkedin: resume.analysis.linkedinScore,
        education: resume.analysis.educationScore,
        experience: resume.analysis.experienceScore,
      },
    },

    // Skills extracted during analysis
    skills: {
      matched: resume.analysis.matchedSkills,
      missing: resume.analysis.missingSkills,
      resumeSkills: resume.analysis.resumeSkills,
    },

    // Resume sections
    education: resume.education,
    experience: resume.experience,

    achievements: resume.achievements,
    projects: resume.projects,
    projectAnalysis: resume.projectAnalysis,

    // Resume evaluation feedback
    feedback: resume.feedback,

    // Recommended skills and improvement suggestions
    recommendations: {
      skills: resume.recommendedSkills,
      suggestions: resume.suggestions,
    },
  };
};

module.exports = buildResumeReport;
