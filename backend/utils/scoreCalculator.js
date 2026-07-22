// Maximum 40 points based on matched job skills
const calculateSkillScore = (matchedSkills = [], jdSkills = []) => {
  if (jdSkills.length === 0) return 0;

  return Math.round((matchedSkills.length / jdSkills.length) * 40);
};

// Maximum 20 points based on project quality
const calculateProjectScore = (projects = []) => {
  if (projects.length === 0) return 0;

  let score = 0;

  for (const project of projects) {
    if (project.github) score += 3;

    if (project.description.length >= 150) score += 2;

    if (project.technologies.length >= 4) score += 2;
  }

  return Math.min(score, 20);
};

// Score resume based on recommended word count
const calculateResumeLengthScore = (wordCount = 0) => {
  if (wordCount >= 400 && wordCount <= 800) return 10;

  if (wordCount >= 300 && wordCount < 400) return 8;

  if (wordCount > 800 && wordCount <= 1000) return 7;

  return 5;
};

// Contact details contribute up to 10 points
const calculateContactScore = ({ email, phone }) => {
  let score = 0;

  if (email) score += 5;

  if (phone) score += 5;

  return score;
};

const calculateGithubScore = (github) => {
  return github ? 5 : 0;
};

const calculateLinkedinScore = (linkedin) => {
  return linkedin ? 5 : 0;
};

const calculateEducationScore = (education) => {
  return education ? 5 : 0;
};

const calculateExperienceScore = (experience) => {
  return experience && experience !== "Fresher" ? 5 : 2;
};

// Combine all category scores into the final ATS score
const calculateFinalATSScore = ({
  skillScore,
  projectScore,
  resumeLengthScore,
  contactScore,
  githubScore,
  linkedinScore,
  educationScore,
  experienceScore,
}) => {
  return (
    skillScore +
    projectScore +
    resumeLengthScore +
    contactScore +
    githubScore +
    linkedinScore +
    educationScore +
    experienceScore
  );
};

module.exports = {
  calculateSkillScore,
  calculateProjectScore,
  calculateResumeLengthScore,
  calculateContactScore,
  calculateGithubScore,
  calculateLinkedinScore,
  calculateEducationScore,
  calculateExperienceScore,
  calculateFinalATSScore,
};
