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
- experience must be a number representing years.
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
- strengths should contain 3 to 5 strengths.
- weakAreas should contain 3 to 5 improvement areas.
- interviewFocus should contain 5 to 8 interview topics based on the candidate's strongest technologies.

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
${interview.experience} years

Seniority:
${aiProfile.seniority}

Difficulty:
${interview.difficulty}

Interview Type:
${interview.interviewType}

Skills:
${aiProfile.skills.join(", ")}

Primary Tech Stack:
${aiProfile.techStack.join(", ")}

Projects:
${aiProfile.projects.join(", ")}

Focus Areas:
${aiProfile.interviewFocus.join(", ")}

Return ONLY valid JSON using this exact structure:

{
  "question": "",
  "topic": "",
  "expectedAnswer": "",
  "hints": []
}

Rules:

- Ask exactly ONE question.
- Do not greet.
- Do not explain outside the JSON.
- Match the candidate's experience and seniority.
- Match the requested difficulty.
- Prefer a topic from the interview focus areas.
- Ask a practical, open-ended question.
- Do not ask multiple questions in one sentence.
- expectedAnswer should describe the important concepts required for a strong answer.
- hints should contain 2 or 3 short hints.
- Return JSON only.
`;
};

const buildAnswerEvaluationPrompt = ({
  question,
  expectedAnswer,
  candidateAnswer,
  topic,
  difficulty,
}) => {
  return `
You are a senior technical interviewer evaluating a candidate's interview answer.

Evaluate the answer fairly, objectively, and according to the requested difficulty.

Question:
${question}

Topic:
${topic}

Difficulty:
${difficulty}

Expected Answer:
${expectedAnswer}

Candidate Answer:
${candidateAnswer}

Return ONLY valid JSON using this exact structure:

{
  "score": 0,
  "feedback": "",
  "idealAnswer": "",
  "strengths": [],
  "improvements": [],
  "followUpNeeded": false
}

Evaluation criteria:

- Technical correctness
- Relevance to the question
- Completeness
- Clarity
- Practical understanding
- Appropriate depth for the difficulty level

Rules:

- score must be a number from 0 to 10.
- Do not penalize minor grammar or spelling mistakes.
- A completely incorrect or irrelevant answer should receive a low score.
- A partially correct answer should receive a proportional score.
- feedback should be concise, specific, and constructive.
- idealAnswer should be a strong example answer suitable for the candidate's level.
- strengths should contain points the candidate explained well.
- improvements should contain missing, unclear, or incorrect concepts.
- followUpNeeded should be true when clarification or deeper assessment would be useful.
- Do not use markdown.
- Do not provide any text outside the JSON.
`;
};

const buildNextInterviewQuestionPrompt = ({
  interview,
  aiProfile,
  previousQuestions,
  latestEvaluation,
}) => {
  const questionHistory = previousQuestions
    .map(
      (item) => `
Question ${item.questionNumber}:
${item.question}

Topic:
${item.topic}

Candidate Answer:
${item.answer || "No answer provided"}

Score:
${item.score ?? 0}/10

Feedback:
${item.feedback || "No feedback available"}
`
    )
    .join("\n");

  return `
You are a senior software engineering interviewer conducting an adaptive interview.

Generate exactly ONE next interview question based on:

- The candidate's resume profile
- Previously asked questions
- Previous answers
- Previous evaluation scores
- Topics that have already been covered
- The requested interview difficulty

===========================
INTERVIEW INFORMATION
===========================

Role:
${interview.jobRole}

Experience:
${interview.experience} years

Difficulty:
${interview.difficulty}

Interview Type:
${interview.interviewType}

Current Question Number:
${previousQuestions.length + 1}

Total Questions:
${interview.totalQuestions}

===========================
CANDIDATE PROFILE
===========================

Seniority:
${aiProfile.seniority}

Skills:
${aiProfile.skills.join(", ")}

Primary Tech Stack:
${aiProfile.techStack.join(", ")}

Projects:
${aiProfile.projects.join(", ")}

Interview Focus:
${aiProfile.interviewFocus.join(", ")}

Strengths:
${aiProfile.strengths.join(", ")}

Weak Areas:
${aiProfile.weakAreas.join(", ")}

===========================
PREVIOUS INTERVIEW HISTORY
===========================

${questionHistory}

===========================
LATEST EVALUATION
===========================

Score:
${latestEvaluation.score}/10

Strengths:
${latestEvaluation.strengths.join(", ")}

Improvements:
${latestEvaluation.improvements.join(", ")}

Follow-up Needed:
${latestEvaluation.followUpNeeded}

Return ONLY valid JSON using this exact structure:

{
  "question": "",
  "topic": "",
  "expectedAnswer": "",
  "hints": [],
  "reason": "",
  "difficulty": ""
}

Adaptive rules:

- Ask exactly ONE question.
- Do not greet the candidate.
- Do not repeat a previously asked question.
- Avoid repeating a topic unless a follow-up is genuinely needed.
- Use the latest answer evaluation to select the next question.
- If the latest score is below 5, ask a simpler question or clarify the weak concept.
- If the latest score is between 5 and 7, continue at a similar level.
- If the latest score is above 7, ask a deeper or more practical question.
- Prefer topics from interviewFocus that have not been covered.
- The question must match the candidate's experience and seniority.
- The question must be open-ended and suitable for an interview.
- Do not combine multiple separate questions.
- expectedAnswer should list the important concepts needed for a strong answer.
- hints should contain 2 or 3 short hints.
- reason should briefly explain why this question was selected.
- difficulty must be one of:
  "easy",
  "medium",
  "hard".
- Return JSON only.
- Do not use markdown.
`;
};

const buildInterviewReportPrompt = ({
  interview,
  questionsAndAnswers,
}) => {
  const interviewHistory = questionsAndAnswers
    .map(
      (item) => `
Question ${item.questionNumber}:
${item.question}

Topic:
${item.topic || "General"}

Difficulty:
${item.difficulty || "medium"}

Candidate Answer:
${item.answer || "No answer provided"}

Score:
${item.score ?? 0}/10

Feedback:
${item.feedback || "No feedback available"}

Strengths:
${item.strengths?.join(", ") || "None"}

Improvements:
${item.improvements?.join(", ") || "None"}
`
    )
    .join("\n");

  const profile =
    interview.aiProfileSnapshot || {};

  return `
You are a senior technical interviewer.

Generate a final interview performance report based on the candidate profile,
interview configuration, questions, answers, and per-question evaluations.

===========================
INTERVIEW INFORMATION
===========================

Job Role:
${interview.jobRole}

Candidate Experience:
${interview.experience} years

Difficulty:
${interview.difficulty}

Interview Type:
${interview.interviewType}

Total Questions:
${interview.totalQuestions}

===========================
CANDIDATE PROFILE
===========================

Candidate Name:
${profile.candidateName || "Candidate"}

Seniority:
${profile.seniority || "Not specified"}

Skills:
${profile.skills?.join(", ") || "Not specified"}

Tech Stack:
${profile.techStack?.join(", ") || "Not specified"}

Resume Strengths:
${profile.strengths?.join(", ") || "Not specified"}

Resume Weak Areas:
${profile.weakAreas?.join(", ") || "Not specified"}

Interview Focus:
${profile.interviewFocus?.join(", ") || "Not specified"}

===========================
INTERVIEW HISTORY
===========================

${interviewHistory}

Return ONLY valid JSON using this exact structure:

{
  "overallScore": 0,
  "overallFeedback": "",
  "recommendation": "",
  "strengthSummary": [],
  "improvementSummary": [],
  "learningRoadmap": [],
  "performanceSummary": "",
  "topicScores": [
    {
      "topic": "",
      "score": 0
    }
  ]
}

Rules:

- overallScore must be between 0 and 10.
- Base the overall score mainly on the candidate's actual question scores.
- Do not inflate the score.
- overallFeedback should be constructive and specific.
- strengthSummary should contain 2 to 5 concise strengths.
- improvementSummary should contain 2 to 5 specific improvement areas.
- learningRoadmap should contain 3 to 6 practical next steps.
- performanceSummary should summarize the candidate's interview performance.
- topicScores should group performance by topic.
- Every topic score must be between 0 and 10.
- recommendation must be exactly one of:
  "Strong Hire",
  "Hire",
  "Borderline",
  "No Hire".
- Use "Strong Hire" only for consistently excellent performance.
- Use "Hire" for good overall performance with manageable gaps.
- Use "Borderline" for mixed or uncertain performance.
- Use "No Hire" for substantial gaps relative to the requested role.
- Return JSON only.
- Do not use markdown.
`;
};

module.exports = {
  buildFirstQuestionPrompt,
  buildResumeAnalysisPrompt,
  buildFirstInterviewQuestionPrompt,
  buildAnswerEvaluationPrompt,
  buildNextInterviewQuestionPrompt,
  buildInterviewReportPrompt,
};