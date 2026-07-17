const SECTION_HEADERS = {
  summary: [
    "Summary",
    "Professional Summary",
    "Career Summary",
    "Executive Summary",
    "Profile",
    "Professional Profile",
    "Objective",
    "Career Objective",
    "About Me",
  ],

  skills: [
    "Skills",
    "Technical Skills",
    "Core Skills",
    "Core Competencies",
    "Technologies",
    "Technology Stack",
    "Tech Stack",
    "Programming Languages",
    "Tools",
  ],

  experience: [
    "Experience",
    "Professional Experience",
    "Work Experience",
    "Employment",
    "Employment History",
    "Work History",
    "Career History",
    "Industry Experience",
  ],

  projects: [
    "Projects",
    "Key Projects",
    "Personal Projects",
    "Academic Projects",
    "Relevant Projects",
  ],

  education: [
    "Education",
    "Academic Background",
    "Qualifications",
    "Educational Qualification",
  ],

  certifications: [
    "Certifications",
    "Certificates",
    "Professional Certifications",
    "Licenses",
  ],
};

const escapeRegex = (text) =>
  text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const extractSection = (text, headers) => {
  const escapedHeaders = headers.map(escapeRegex).join("|");

  const regex = new RegExp(
    `(?:^|\\n)\\s*(?:${escapedHeaders})\\s*:?\\s*\\n([\\s\\S]*?)(?=\\n\\s*(?:${Object.values(
      SECTION_HEADERS
    )
      .flat()
      .map(escapeRegex)
      .join("|")})\\s*:?\\s*\\n|$)`,
    "i"
  );

  const match = text.match(regex);

  return match
    ? match[1]
        .replace(/\n{3,}/g, "\n\n")
        .trim()
    : "";
};

const parseResumeSections = (text) => {
  return {
    summary: extractSection(text, SECTION_HEADERS.summary),

    skills: extractSection(text, SECTION_HEADERS.skills),

    experience: extractSection(
      text,
      SECTION_HEADERS.experience
    ),

    projects: extractSection(
      text,
      SECTION_HEADERS.projects
    ),

    education: extractSection(
      text,
      SECTION_HEADERS.education
    ),

    certifications: extractSection(
      text,
      SECTION_HEADERS.certifications
    ),
  };
};

module.exports = {
  parseResumeSections,
};