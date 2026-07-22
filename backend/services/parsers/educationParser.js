// Locate the Education section from resume text
const extractEducationSection = (resumeText) => {
  const sectionRegex =
    /\b(EDUCATION|ACADEMIC\s+BACKGROUND|ACADEMICS?)\b([\s\S]*?)(?=\b(SUMMARY|PROJECTS?|EXPERIENCE|TECHNICAL\s+SKILLS|SKILLS|CERTIFICATIONS|ACHIEVEMENTS|LANGUAGES|INTERESTS|DECLARATION|REFERENCES?)\b|$)/i;

  const match = resumeText.match(sectionRegex);

  return match ? match[2].trim() : "";
};

// Clean and normalize extracted education section
const normalizeEducationSection = (sectionText) => {
  if (!sectionText) return "";

  return sectionText
    .replace(/\r/g, "")
    .replace(/[ \t]+/g, " ")
    .replace(/\bH\.?\s*S\.?\s*C\.?/gi, "\nH.S.C.")
    .replace(/\bS\.?\s*S\.?\s*C\.?/gi, "\nS.S.C.")
    .replace(/\n{2,}/g, "\n")
    .trim();
};

// Split education section into readable entries
const splitEducation = (normalizedSection) => {
  if (!normalizedSection) return [];

  return normalizedSection
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
};

// Extract formatted education information
const extractEducation = (resumeText = "") => {
  const section = extractEducationSection(resumeText);

  const normalized = normalizeEducationSection(section);

  const education = splitEducation(normalized);

  return education.join("\n");
};

module.exports = extractEducation;
