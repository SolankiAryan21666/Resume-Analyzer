// Locate Achievements or Certifications section
const extractAchievementSection = (resumeText) => {
  const sectionRegex =
    /\b(ACHIEVEMENTS?|CERTIFICATIONS?)\b([\s\S]*?)(?=\b(PROJECTS?|TECHNICAL\s+SKILLS|SKILLS|EDUCATION|EXPERIENCE|SUMMARY|LANGUAGES|INTERESTS|DECLARATION|REFERENCES?)\b|$)/i;

  const match = resumeText.match(sectionRegex);

  return match ? match[2].trim() : "";
};

// Normalize wrapped achievement entries
const normalizeAchievementSection = (sectionText) => {
  if (!sectionText) return "";

  const lines = sectionText
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const normalized = [];

  for (const line of lines) {
    // New bullet
    if (/^[•*-]/.test(line)) {
      normalized.push(line);
      continue;
    }

    // Continue previous bullet
    if (normalized.length && /^[•*-]/.test(normalized[normalized.length - 1])) {
      normalized[normalized.length - 1] += " " + line;
      continue;
    }

    normalized.push(line);
  }

  return normalized.join("\n");
};

// Split achievements into individual items
const splitAchievements = (normalizedSection) => {
  if (!normalizedSection) return [];

  return normalizedSection
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
};

// Remove bullet characters from achievement
const parseAchievement = (line) => {
  return line.replace(/^[•*-]\s*/, "").trim();
};

// Extract formatted achievements list
const extractAchievements = (resumeText = "") => {
  const section = extractAchievementSection(resumeText);

  const normalized = normalizeAchievementSection(section);

  const achievements = splitAchievements(normalized)
    .map(parseAchievement)
    .filter(Boolean);

  return achievements;
};

module.exports = extractAchievements;
