// Generate section-wise feedback for the analyzed resume
const generateResumeFeedback = ({
  email,
  phone,
  github,
  linkedin,
  education,
  experience,
  projects = [],
  achievements = [],
  resumeLength = 0,
}) => {
  const feedback = Object.create(null);

  // Contact
  const contactMissing = [];

  if (!email) contactMissing.push("Email");
  if (!phone) contactMissing.push("Phone");
  if (!github) contactMissing.push("GitHub");
  if (!linkedin) contactMissing.push("LinkedIn");

  // Contact
  feedback.contact = {
    status:
      contactMissing.length === 0
        ? "Excellent"
        : contactMissing.length <= 2
          ? "Good"
          : "Weak",

    reason:
      contactMissing.length === 0
        ? "All important contact information is present."
        : `Missing: ${contactMissing.join(", ")}.`,
  };

  // Education
  feedback.education = {
    status: education ? "Good" : "Weak",
    reason: education
      ? "Education section detected."
      : "Education section not found.",
  };

  // Experience
  feedback.experience = {
    status: experience && experience !== "Fresher" ? "Good" : "Weak",

    reason:
      experience && experience !== "Fresher"
        ? `Experience detected (${experience}).`
        : "No professional experience detected.",
  };

  // Projects
  feedback.projects = {
    status:
      projects.length >= 3
        ? "Excellent"
        : projects.length >= 2
          ? "Good"
          : "Weak",

    reason:
      projects.length === 0
        ? "No projects detected."
        : `${projects.length} project(s) detected.`,
  };

  // Achievements
  feedback.achievements = {
    status: achievements.length ? "Good" : "Weak",

    reason: achievements.length
      ? `${achievements.length} achievement(s) found.`
      : "No achievements section detected.",
  };

  // Resume Length
  feedback.resumeLength = {
    status:
      resumeLength >= 400 && resumeLength <= 800
        ? "Excellent"
        : "Needs Improvement",

    reason:
      resumeLength >= 400 && resumeLength <= 800
        ? `${resumeLength} words (ideal length).`
        : `${resumeLength} words. Recommended 400–800 words.`,
  };

  return feedback;
};

module.exports = generateResumeFeedback;
