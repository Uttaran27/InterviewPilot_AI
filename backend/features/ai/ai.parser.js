const cleanQuestion = (text = "") => {
  return text.replace(/^["']|["']$/g, "").trim();
};

const normalizeStringArray = (value) => {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .filter((item) => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean);
};

const extractJson = (content) => {
  if (typeof content !== "string") {
    throw new Error(
      "AI response must be a string."
    );
  }

  let cleaned = content.trim();

  cleaned = cleaned
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  const firstBrace =
    cleaned.indexOf("{");

  const lastBrace =
    cleaned.lastIndexOf("}");

  if (
    firstBrace === -1 ||
    lastBrace === -1 ||
    lastBrace <= firstBrace
  ) {
    throw new Error(
      "No valid JSON object was found."
    );
  }

  const jsonContent = cleaned.slice(
    firstBrace,
    lastBrace + 1
  );

  return JSON.parse(jsonContent);
};

const parseResumeAnalysis = (content) => {
  try {
    const parsed = extractJson(content);

    return {
      candidateName:
        typeof parsed.candidateName ===
        "string"
          ? parsed.candidateName.trim()
          : "",

      recommendedRole:
        typeof parsed.recommendedRole ===
        "string"
          ? parsed.recommendedRole.trim()
          : "",

      alternateRoles:
        normalizeStringArray(
          parsed.alternateRoles
        ),

      experience: Number.isFinite(
        Number(parsed.experience)
      )
        ? Math.max(
            0,
            Number(parsed.experience)
          )
        : 0,

      seniority:
        typeof parsed.seniority ===
        "string"
          ? parsed.seniority.trim()
          : "",

      skills: normalizeStringArray(
        parsed.skills
      ),

      techStack: normalizeStringArray(
        parsed.techStack
      ),

      projects: normalizeStringArray(
        parsed.projects
      ),

      strengths: normalizeStringArray(
        parsed.strengths
      ),

      weakAreas: normalizeStringArray(
        parsed.weakAreas
      ),

      interviewFocus:
        normalizeStringArray(
          parsed.interviewFocus
        ),
    };
  } catch (error) {
    console.error(
      "Resume analysis parsing failed:",
      error.message
    );

    console.error(
      "Raw resume analysis response:",
      content
    );

    throw new Error(
      "Invalid resume analysis JSON."
    );
  }
};

const parseInterviewQuestion = (content) => {
  try {
    const parsed = extractJson(content);

    const question = cleanQuestion(
      typeof parsed.question === "string"
        ? parsed.question
        : ""
    );

    if (!question) {
      throw new Error(
        "Question is missing."
      );
    }

    const allowedDifficulties = [
      "easy",
      "medium",
      "hard",
    ];

    const parsedDifficulty =
      typeof parsed.difficulty ===
      "string"
        ? parsed.difficulty
            .trim()
            .toLowerCase()
        : "medium";

    return {
      question,

      topic:
        typeof parsed.topic === "string"
          ? parsed.topic.trim()
          : "General",

      difficulty:
        allowedDifficulties.includes(
          parsedDifficulty
        )
          ? parsedDifficulty
          : "medium",

      expectedAnswer:
        typeof parsed.expectedAnswer ===
        "string"
          ? parsed.expectedAnswer.trim()
          : "",

      hints: normalizeStringArray(
        parsed.hints
      ),

      generationReason:
        typeof parsed.generationReason ===
        "string"
          ? parsed.generationReason.trim()
          : typeof parsed.reason === "string"
          ? parsed.reason.trim()
          : "",
    };
  } catch (error) {
    console.error(
      "Interview question parsing failed:",
      error.message
    );

    console.error(
      "Raw interview question response:",
      content
    );

    throw new Error(
      "Invalid interview question JSON."
    );
  }
};

const parseAnswerEvaluation = (content) => {
  try {
    const parsed = extractJson(content);

    const numericScore = Number(
      parsed.score
    );

    return {
      score: Number.isFinite(
        numericScore
      )
        ? Math.max(
            0,
            Math.min(
              10,
              numericScore
            )
          )
        : 0,

      feedback:
        typeof parsed.feedback ===
        "string"
          ? parsed.feedback.trim()
          : "",

      idealAnswer:
        typeof parsed.idealAnswer ===
        "string"
          ? parsed.idealAnswer.trim()
          : "",

      strengths:
        normalizeStringArray(
          parsed.strengths
        ),

      improvements:
        normalizeStringArray(
          parsed.improvements
        ),

      followUpNeeded:
        typeof parsed.followUpNeeded ===
        "boolean"
          ? parsed.followUpNeeded
          : false,
    };
  } catch (error) {
    console.error(
      "Answer evaluation parsing failed:",
      error.message
    );

    console.error(
      "Raw answer evaluation response:",
      content
    );

    throw new Error(
      "Invalid answer evaluation JSON."
    );
  }
};

const parseNextInterviewQuestion = (
  content
) => {
  try {
    const parsed = extractJson(content);

    const question = cleanQuestion(
      typeof parsed.question === "string"
        ? parsed.question
        : ""
    );

    if (!question) {
      throw new Error(
        "Question is missing."
      );
    }

    const allowedDifficulties = [
      "easy",
      "medium",
      "hard",
    ];

    const parsedDifficulty =
      typeof parsed.difficulty ===
      "string"
        ? parsed.difficulty
            .trim()
            .toLowerCase()
        : "medium";

    return {
      question,

      topic:
        typeof parsed.topic === "string"
          ? parsed.topic.trim()
          : "General",

      difficulty:
        allowedDifficulties.includes(
          parsedDifficulty
        )
          ? parsedDifficulty
          : "medium",

      expectedAnswer:
        typeof parsed.expectedAnswer ===
        "string"
          ? parsed.expectedAnswer.trim()
          : "",

      hints:
        normalizeStringArray(
          parsed.hints
        ),

      generationReason:
        typeof parsed.generationReason ===
        "string"
          ? parsed.generationReason.trim()
          : typeof parsed.reason === "string"
          ? parsed.reason.trim()
          : "",
    };
  } catch (error) {
    console.error(
      "Next interview question parsing failed:",
      error.message
    );

    console.error(
      "Raw next question response:",
      content
    );

    throw new Error(
      "Invalid next interview question JSON."
    );
  }
};

const parseInterviewReport = (content) => {
  try {
    const parsed = extractJson(content);

    const numericScore = Number(
      parsed.overallScore
    );

    const overallScore =
      Number.isFinite(numericScore)
        ? Math.min(
            10,
            Math.max(
              0,
              numericScore
            )
          )
        : 0;

    const allowedRecommendations = [
      "Strong Hire",
      "Hire",
      "Borderline",
      "No Hire",
    ];

    const recommendation =
      allowedRecommendations.includes(
        parsed.recommendation
      )
        ? parsed.recommendation
        : "Borderline";

    const topicScores =
      Array.isArray(parsed.topicScores)
        ? parsed.topicScores
            .map((item) => {
              const topicScore =
                Number(item?.score);

              return {
                topic:
                  typeof item?.topic ===
                  "string"
                    ? item.topic.trim()
                    : "",

                score:
                  Number.isFinite(
                    topicScore
                  )
                    ? Math.min(
                        10,
                        Math.max(
                          0,
                          topicScore
                        )
                      )
                    : 0,
              };
            })
            .filter(
              (item) => item.topic
            )
        : [];

    return {
      overallScore,

      overallFeedback:
        typeof parsed.overallFeedback ===
        "string"
          ? parsed.overallFeedback.trim()
          : "",

      recommendation,

      strengthSummary:
        normalizeStringArray(
          parsed.strengthSummary
        ),

      improvementSummary:
        normalizeStringArray(
          parsed.improvementSummary
        ),

      learningRoadmap:
        normalizeStringArray(
          parsed.learningRoadmap
        ),

      performanceSummary:
        typeof parsed.performanceSummary ===
        "string"
          ? parsed.performanceSummary.trim()
          : "",

      topicScores,
    };
  } catch (error) {
    console.error(
      "Interview report parsing failed:",
      error.message
    );

    console.error(
      "Raw interview report response:",
      content
    );

    throw new Error(
      "Invalid interview report JSON."
    );
  }
};

module.exports = {
  cleanQuestion,
  parseResumeAnalysis,
  parseInterviewQuestion,
  parseAnswerEvaluation,
  parseNextInterviewQuestion,
  parseInterviewReport,
};