const TECHNOLOGY_PATTERNS = {
  React: [/React/i, /React\.js/i],

  "Node.js": [/Node\.js/i],

  "Express.js": [/Express/i, /Express\.js/i],

  MongoDB: [/MongoDB/i],

  MySQL: [/MySQL/i],

  JWT: [/JWT/i],

  Git: [/Git/i],

  GitHub: [/GitHub/i],

  Postman: [/Postman/i],

  MERN: [/MERN/i],

  "REST API": [/REST API/i, /REST APIs/i, /RESTful API/i, /RESTful APIs/i],
};

// Locate Projects section
const extractProjectSection = (resumeText) => {
  const sectionRegex =
    /\bPROJECTS?\b([\s\S]*?)(?=\bTECHNICAL\s+SKILLS\b|\bSKILLS\b|\bCERTIFICATIONS\b|\bACHIEVEMENTS\b|\bLANGUAGES\b|\bINTERESTS\b|\bDECLARATION\b|$)/i;

  const match = resumeText.match(sectionRegex);

  return match ? match[1].trim() : "";
};

// Locate Projects section
const normalizeProjectSection = (sectionText) => {
  if (!sectionText) return "";

  const lines = sectionText
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const normalized = [];

  for (const line of lines) {
    // -----------------------------
    // New Project Title
    // -----------------------------
    if (/^[A-Za-z].+[A-Za-z0-9_-]+\/[A-Za-z0-9_-]+$/i.test(line)) {
      normalized.push(line);
      continue;
    }

    // -----------------------------
    // New Bullet
    // -----------------------------
    if (line.startsWith("•")) {
      normalized.push(line);
      continue;
    }

    // -----------------------------
    // Continuation of previous bullet
    // -----------------------------
    if (
      normalized.length &&
      normalized[normalized.length - 1].startsWith("•")
    ) {
      normalized[normalized.length - 1] += " " + line;
      continue;
    }

    // -----------------------------
    // Continuation of project title
    // -----------------------------
    if (normalized.length) {
      normalized[normalized.length - 1] += " " + line;
    } else {
      normalized.push(line);
    }
  }

  return normalized.join("\n");
};

// Split projects into individual blocks
const splitIntoProjectBlocks = (normalizedSection) => {
  if (!normalizedSection) return [];

  const lines = normalizedSection
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const blocks = [];

  let currentBlock = [];

  const projectTitleRegex = /^[A-Za-z].+[A-Za-z0-9_-]+\/[A-Za-z0-9_-]+$/;

  for (const line of lines) {
    if (projectTitleRegex.test(line)) {
      if (currentBlock.length > 0) {
        blocks.push(currentBlock);
      }

      currentBlock = [line];
    } else {
      currentBlock.push(line);
    }
  }

  if (currentBlock.length > 0) {
    blocks.push(currentBlock);
  }

  return blocks;
};

// Parse one project block into structured data
const parseProject = (block) => {
  if (!block || block.length === 0) return null;

  // -------------------------
  // First line
  // -------------------------
  const firstLine = block[0];

  // -------------------------
  // GitHub Repository
  // -------------------------
  const githubMatch = firstLine.match(/([A-Za-z0-9_-]+\/[A-Za-z0-9._-]+)/);

  const github = githubMatch ? githubMatch[1] : "";

  // -------------------------
  // Remove github from title
  // -------------------------
  const title = firstLine
    .replace(/([A-Za-z0-9_-]+\/[A-Za-z0-9._-]+)/, "")
    .trim();

  // -------------------------
  // Description
  // -------------------------
  const description = block
    .slice(1)
    .map((line) => line.replace(/^•\s*/, "").trim())
    .join(" ");

  // -------------------------
  // Technologies
  // -------------------------
  const technologies = [];

  // Detect technologies
  for (const [technology, patterns] of Object.entries(TECHNOLOGY_PATTERNS)) {
    if (patterns.some((pattern) => pattern.test(description))) {
      technologies.push(technology);
    }
  }

  // Expand MERN into individual technologies
  if (technologies.includes("MERN")) {
    const mernStack = ["React", "Node.js", "Express.js", "MongoDB"];

    for (const tech of mernStack) {
      if (!technologies.includes(tech)) {
        technologies.push(tech);
      }
    }
  }

  // Sort alphabetically
  technologies.sort();

  return {
    title,
    github,
    description,
    technologies,
  };
};

// Extract all projects from resume
const extractProjects = (resumeText = "") => {
  const section = extractProjectSection(resumeText);

  const normalizedSection = normalizeProjectSection(section);

  const blocks = splitIntoProjectBlocks(normalizedSection);

  const projects = blocks.map(parseProject).filter(Boolean);

  return projects;
};

module.exports = extractProjects;
