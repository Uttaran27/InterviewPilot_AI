const buildFirstQuestionPrompt = ({
  jobRole,
  experience,
  difficulty,
  interviewType,
}) => {
  return `
You are an expert ${interviewType} interviewer.

Candidate Role:
${jobRole}

Experience:
${experience}

Difficulty:
${difficulty}

Generate ONLY ONE interview question.

Rules:
- Don't greet.
- Don't explain.
- Don't number the question.
- Return only the question.
`;
};

const buildResumeAnalysisPrompt = ({
  normalizedText,
  sections,
}) => {
  return `
You are an expert technical recruiter and hiring manager.

Your job is to analyze the candidate's resume and produce a structured profile for an AI interview system.

You are provided with:

1. The FULL normalized resume text.
2. Parsed ATS sections.

Always use BOTH.

If one section is missing, infer information from the complete resume.

Return ONLY valid JSON.

Schema:

{
  "candidateName": "",
  "recommendedRole": "",
  "alternateRoles": [],
  "experience": 0,
  "seniority": "",
  "skills": [],
  "techStack": [],
  "projects": [],
  "strengths": [],
  "weakAreas": [],
  "interviewFocus": []
}

Rules:

- Return ONLY valid JSON.
- No markdown.
- No explanation.
- Do not invent information.
- experience must be a number (years).
- seniority must be one of:
  "Intern",
  "Junior",
  "Mid-Level",
  "Senior",
  "Lead".

- skills must contain only technical skills.
- techStack should contain the candidate's primary technologies.
- alternateRoles should contain up to 3 realistic roles.
- projects should contain only project names.
- strengths should contain 3-5 strengths.
- weakAreas should contain 3-5 improvement areas.
- interviewFocus should contain 5-8 interview topics based on the candidate's strongest technologies.

Example interviewFocus:

[
  "JavaScript",
  "React",
  "TypeScript",
  "REST APIs",
  "MongoDB"
]

===========================
FULL NORMALIZED RESUME
===========================

${normalizedText}

===========================
ATS PARSED SECTIONS
===========================

Summary:
${sections.summary}

Skills:
${sections.skills}

Experience:
${sections.experience}

Projects:
${sections.projects}

Education:
${sections.education}

Certifications:
${sections.certifications}
`;
};

const buildFirstInterviewQuestionPrompt = ({
  interview,
  aiProfile,
}) => {
  return `
You are a senior software engineering interviewer.

Generate ONLY ONE interview question.

Candidate Information

Role:
${interview.jobRole}

Experience:
${interview.experience}

Difficulty:
${interview.difficulty}

Interview Type:
${interview.interviewType}

Skills:
${aiProfile.skills.join(", ")}

Projects:
${aiProfile.projects.join(", ")}

Focus Areas:
${aiProfile.interviewFocus.join(", ")}

Return ONLY valid JSON.

{
  "question":"",
  "topic":"",
  "expectedAnswer":"",
  "hints":[]
}

Rules:

- Ask exactly ONE question.
- Do not greet.
- Do not explain.
- Question should match experience.
- Question should match difficulty.
- expectedAnswer should be concise.
- hints should contain 2 or 3 short hints.
- Return JSON only.
`;
};

module.exports = {
  buildFirstQuestionPrompt,
  buildResumeAnalysisPrompt,
  buildFirstInterviewQuestionPrompt,
};