const mapTopicScore = (topicScore) => ({
  topic: topicScore.topic,
  score: topicScore.score,
});

const mapInterviewReport = (
  interview,
  generatedNow = false
) => ({
  interviewId: interview._id.toString(),

  jobRole: interview.jobRole,
  experience: interview.experience,
  difficulty: interview.difficulty,
  interviewType: interview.interviewType,

  totalQuestions: interview.totalQuestions,
  completedQuestions:
    interview.completedQuestions,
  currentQuestionIndex:
    interview.currentQuestionIndex,

  status: interview.status,
  reportStatus: interview.reportStatus,
  generatedNow,

  score: interview.score,

  overallFeedback:
    interview.overallFeedback || "",

  recommendation:
    interview.recommendation || "",

  strengthSummary:
    interview.strengthSummary || [],

  improvementSummary:
    interview.improvementSummary || [],

  learningRoadmap:
    interview.learningRoadmap || [],

  performanceSummary:
    interview.performanceSummary || "",

  topicScores:
    interview.topicScores?.map(
      mapTopicScore
    ) || [],

  startedAt: interview.startedAt,
  completedAt: interview.completedAt,
  createdAt: interview.createdAt,
  updatedAt: interview.updatedAt,
});

module.exports = {
  mapInterviewReport,
};