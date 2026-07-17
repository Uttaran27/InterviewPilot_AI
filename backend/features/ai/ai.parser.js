const cleanQuestion = (text = "") => {
  return text.replace(/^["']|["']$/g, "").trim();
};

const parseResumeAnalysis = (content) => {
  try {
    const parsed = JSON.parse(content);

    return {
      candidateName: parsed.candidateName || "",

      recommendedRole: parsed.recommendedRole || "",

      alternateRoles: Array.isArray(parsed.alternateRoles)
        ? parsed.alternateRoles
        : [],

      experience:
        typeof parsed.experience === "number"
          ? parsed.experience
          : Number(parsed.experience) || 0,

      seniority: parsed.seniority || "",

      skills: Array.isArray(parsed.skills)
        ? parsed.skills
        : [],

      techStack: Array.isArray(parsed.techStack)
        ? parsed.techStack
        : [],

      projects: Array.isArray(parsed.projects)
        ? parsed.projects
        : [],

      strengths: Array.isArray(parsed.strengths)
        ? parsed.strengths
        : [],

      weakAreas: Array.isArray(parsed.weakAreas)
        ? parsed.weakAreas
        : [],

      interviewFocus: Array.isArray(parsed.interviewFocus)
        ? parsed.interviewFocus
        : [],
    };
  } catch (error) {
    throw new Error("Invalid resume analysis JSON.");
  }
};

const parseInterviewQuestion = (content) => {
  try {
    const parsed = JSON.parse(content);

    return {
      question: cleanQuestion(parsed.question || ""),

      topic: parsed.topic || "",

      expectedAnswer:
        parsed.expectedAnswer || "",

      hints: Array.isArray(parsed.hints)
        ? parsed.hints
        : [],
    };
  } catch (error) {
    throw new Error(
      "Invalid interview question JSON."
    );
  }
};

module.exports = {
  cleanQuestion,
  parseResumeAnalysis,
  parseInterviewQuestion,
};