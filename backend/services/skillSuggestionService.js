const SUGGESTIONS = require("../constants/suggestions");

// Generate learning suggestions for missing job skills
const generateSuggestions = (missingSkills) => {
  if (!Array.isArray(missingSkills)) {
    return [];
  }

  const suggestions = [];

  for (const skill of missingSkills) {
    if (SUGGESTIONS[skill]) {
      suggestions.push(SUGGESTIONS[skill]);
    } else {
      suggestions.push(
        `Consider learning ${skill} to improve your chances for this role.`,
      );
    }
  }

  return suggestions;
};

module.exports = generateSuggestions;
