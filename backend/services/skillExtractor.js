const SKILLS = require("../constants/skills");

// Escape regex special characters before building dynamic patterns
const escapeRegex = (text) => {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

// Extract all supported technical skills from resume text
const extractSkills = (text) => {
  if (!text || typeof text !== "string") {
    return [];
  }

  // Normalize text for case-insensitive matching
  const normalizedText = text
    .toLowerCase()
    .replace(/[\n\r\t]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const matchedSkills = new Set();

  // Compare resume text against every supported skill
  for (const category of Object.values(SKILLS)) {
    for (const skill of category) {
      const normalizedSkill = skill.toLowerCase().trim();

      // -------- Special cases --------
      // C++
      if (normalizedSkill === "c++") {
        if (/\bc\+\+\b/i.test(normalizedText)) {
          matchedSkills.add(skill);
        }
        continue;
      }

      // C#
      if (normalizedSkill === "c#") {
        if (/\bc#/i.test(normalizedText)) {
          matchedSkills.add(skill);
        }
        continue;
      }

      // Skills containing spaces or punctuation
      if (
        normalizedSkill.includes(" ") ||
        normalizedSkill.includes(".") ||
        normalizedSkill.includes("+") ||
        normalizedSkill.includes("#") ||
        normalizedSkill.includes("/")
      ) {
        if (normalizedText.includes(normalizedSkill)) {
          matchedSkills.add(skill);
        }
        continue;
      }

      // Normal skills
      const regex = new RegExp(`\\b${escapeRegex(normalizedSkill)}\\b`, "i");

      if (regex.test(normalizedText)) {
        matchedSkills.add(skill);
      }
    }
  }

  // Return unique skills in alphabetical order
  return Array.from(matchedSkills).sort();
};

module.exports = extractSkills;
