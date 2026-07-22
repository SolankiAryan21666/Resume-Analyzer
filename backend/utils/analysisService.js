const extractSkills = require("../services/skillExtractor");

const {
  calculateSkillScore,
  calculateProjectScore,
  calculateResumeLengthScore,
  calculateContactScore,
  calculateGithubScore,
  calculateLinkedinScore,
  calculateEducationScore,
  calculateExperienceScore,
  calculateFinalATSScore,
} = require("./scoreCalculator");

// Normalize skills for case-insensitive comparison
const normalizeSkills = (skills = []) => {
  return [...new Set(skills)].map((skill) => skill.toLowerCase().trim());
};

// Compare resume skills with job description skills
const compareSkills = (resumeSkills = [], jdSkills = []) => {
  const normalizedResume = normalizeSkills(resumeSkills);

  const matchedSkills = [];
  const missingSkills = [];

  for (const skill of [...new Set(jdSkills)]) {
    if (normalizedResume.includes(skill.toLowerCase().trim())) {
      matchedSkills.push(skill);
    } else {
      missingSkills.push(skill);
    }
  }

  return {
    matchedSkills,
    missingSkills,
  };
};

// Calculate complete ATS score and skill matching results
const calculateATSScore = (
  resumeSkills = [],
  jobDescription = "",
  projects = [],
  resumeLength = 0,
  email = "",
  phone = "",
  github = "",
  linkedin = "",
  education = "",
  experience = "",
) => {

  // Extract required skills from the job description
  const jdSkills = [...new Set(extractSkills(jobDescription))];

  const { matchedSkills, missingSkills } = compareSkills(
    resumeSkills,
    jdSkills,
  );

  const skillScore = calculateSkillScore(matchedSkills, jdSkills);

  const projectScore = calculateProjectScore(projects);

  const resumeLengthScore = calculateResumeLengthScore(resumeLength);

  const contactScore = calculateContactScore({
    email,
    phone,
  });

  const githubScore = calculateGithubScore(github);

  const linkedinScore = calculateLinkedinScore(linkedin);

  const educationScore = calculateEducationScore(education);

  const experienceScore = calculateExperienceScore(experience);

  const atsScore = calculateFinalATSScore({
    skillScore,
    projectScore,
    resumeLengthScore,
    contactScore,
    githubScore,
    linkedinScore,
    educationScore,
    experienceScore,
  });

  // Return complete ATS analysis
  return {
    atsScore,

    skillScore,
    projectScore,
    resumeLengthScore,

    contactScore,
    githubScore,
    linkedinScore,
    educationScore,
    experienceScore,

    matchedSkills,
    missingSkills,
    jdSkills,
  };
};

module.exports = {
  calculateATSScore,
  normalizeSkills,
  compareSkills,
};
