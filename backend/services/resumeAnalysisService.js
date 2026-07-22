// Import resume section parsers and project analyzer
const extractProjects = require("./parsers/projectParser");
const extractAchievements = require("./parsers/achievementParser");
const extractExperiences = require("./parsers/experienceParser");
const extractEducation = require("./parsers/educationParser");
const extractContactInformation = require("./parsers/contactParser");
const analyzeProjects = require("./projectAnalysisService");

// Main Service
const analyzeResume = (resumeText, extractedSkills) => {
  const rawText = String(resumeText || "");

  // Normalize extracted text before analysis
  const normalizedText = rawText
    .replace(/\r/g, "")
    .replace(/[ \t]+/g, " ")
    .trim();

  const wordCount = normalizedText.split(/\s+/).filter(Boolean).length;

  const { email, phone, github, linkedin } = extractContactInformation(rawText);
  const education = extractEducation(rawText);
  const experience = extractExperiences(rawText);
  const projects = extractProjects(normalizedText);
  const projectAnalysis = analyzeProjects(projects);
  const achievements = extractAchievements(rawText);

  // Return all extracted resume information
  return {
    email,
    phone,
    github,
    linkedin,
    education,
    experience,
    projects,
    achievements,
    projectAnalysis,

    analysis: {
      resumeLength: wordCount,
      totalSkills: extractedSkills.length,
    },
  };
};

module.exports = analyzeResume;
