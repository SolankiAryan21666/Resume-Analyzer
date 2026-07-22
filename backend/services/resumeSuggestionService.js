// Generate resume improvement suggestions
const generateResumeSuggestions = (resume) => {
  const suggestions = [];

  // Contact Information
  if (!resume.email) suggestions.push("Add a professional email address.");

  if (!resume.phone) suggestions.push("Add your contact number.");

  if (!resume.linkedin) suggestions.push("Add your LinkedIn profile.");

  if (!resume.github) suggestions.push("Add your GitHub profile.");

  // Education
  if (!resume.education) suggestions.push("Include your education details.");

  // Experience
  if (!resume.experience)
    suggestions.push(
      "Add internships, freelance work, or real-world experience to strengthen your resume.",
    );

  // Projects
  if (!resume.projects || resume.projects.length < 2) {
    suggestions.push("Include at least 2 strong technical projects.");
  }

  if (
    resume.projectAnalysis &&
    resume.projectAnalysis.averageTechnologies < 3
  ) {
    suggestions.push("Use a wider range of technologies in your projects.");
  }

  if (resume.projectAnalysis && resume.projectAnalysis.strongProjects === 0) {
    suggestions.push("Build at least one production-level project.");
  }

  // Skills
  if (!resume.skills || resume.skills.length < 8) {
    suggestions.push("Include more relevant technical skills.");
  }

  // Resume Length
  if (resume.analysis && resume.analysis.resumeLength < 350) {
    suggestions.push(
      "Your resume is too short. Add measurable achievements and project details.",
    );
  }

  // ATS Suggestions (only after Job Description analysis)

  if (resume.atsScore !== undefined) {
    if (resume.atsScore < 60) {
      suggestions.push(
        "Your ATS score is low. Tailor your resume according to the job description.",
      );
    }

    if (resume.missingSkills && resume.missingSkills.length > 0) {
      suggestions.push(
        `Add these missing skills if you have them: ${resume.missingSkills.join(", ")}.`,
      );
    }

    if (resume.recommendedSkills && resume.recommendedSkills.length > 0) {
      suggestions.push(
        `Recommended skills: ${resume.recommendedSkills.join(", ")}.`,
      );
    }
  }

  // Final message

  if (suggestions.length === 0) {
    suggestions.push(
      "Excellent resume! It is well optimized for ATS and contains all important sections.",
    );
  }

  return suggestions;
};

module.exports = generateResumeSuggestions;
