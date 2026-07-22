// Locate the Experience section from resume
const extractExperienceSection = (resumeText) => {
  const sectionRegex =
    /^\s*(EXPERIENCE|WORK EXPERIENCE|PROFESSIONAL EXPERIENCE|EMPLOYMENT HISTORY|INTERNSHIPS?)\s*$([\s\S]*?)(?=^\s*(PROJECTS?|TECHNICAL\s+SKILLS|SKILLS|EDUCATION|ACHIEVEMENTS?|SUMMARY|LANGUAGES|INTERESTS|DECLARATION|REFERENCES?)\s*$|$)/im;

  const match = resumeText.match(sectionRegex);

  return match ? match[2].trim() : "";
};

// Merge wrapped bullet points into complete experience entries
const normalizeExperienceSection = (sectionText) => {
  if (!sectionText) return "";

  const lines = sectionText
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const normalized = [];

  for (const line of lines) {
    if (/^[•*-]/.test(line)) {
      normalized.push(line);
      continue;
    }

    if (
      normalized.length &&
      normalized[normalized.length - 1].startsWith("•")
    ) {
      normalized[normalized.length - 1] += " " + line;
      continue;
    }

    normalized.push(line);
  }

  return normalized.join("\n");
};

// Extract formatted work experience section
const extractExperiences = (resumeText = "") => {
  const section = extractExperienceSection(resumeText);

  const normalized = normalizeExperienceSection(section);

  return normalized;
};

module.exports = extractExperiences;
