/**
 * @swagger
 * components:
 *   schemas:
 *     InterviewTopicScore:
 *       type: object
 *       properties:
 *         topic:
 *           type: string
 *           example: JavaScript
 *         score:
 *           type: number
 *           minimum: 0
 *           maximum: 10
 *           example: 8
 *
 *     InterviewReport:
 *       type: object
 *       properties:
 *         interviewId:
 *           type: string
 *           example: 66b5e1279be7432b1c4ad876
 *         jobRole:
 *           type: string
 *           example: Frontend Developer
 *         experience:
 *           type: number
 *           example: 2
 *         difficulty:
 *           type: string
 *           enum:
 *             - easy
 *             - medium
 *             - hard
 *           example: medium
 *         interviewType:
 *           type: string
 *           enum:
 *             - technical
 *             - hr
 *             - behavioral
 *           example: technical
 *         totalQuestions:
 *           type: integer
 *           example: 5
 *         completedQuestions:
 *           type: integer
 *           example: 5
 *         currentQuestionIndex:
 *           type: integer
 *           example: 5
 *         status:
 *           type: string
 *           enum:
 *             - pending
 *             - in_progress
 *             - completed
 *             - abandoned
 *           example: completed
 *         reportStatus:
 *           type: string
 *           enum:
 *             - not_generated
 *             - generating
 *             - generated
 *             - failed
 *           example: generated
 *         generatedNow:
 *           type: boolean
 *           example: false
 *         score:
 *           type: number
 *           minimum: 0
 *           maximum: 10
 *           example: 7.8
 *         overallFeedback:
 *           type: string
 *           example: The candidate demonstrated strong JavaScript fundamentals but needs more depth in performance optimisation.
 *         recommendation:
 *           type: string
 *           enum:
 *             - Strong Hire
 *             - Hire
 *             - Borderline
 *             - No Hire
 *           example: Hire
 *         strengthSummary:
 *           type: array
 *           items:
 *             type: string
 *           example:
 *             - Strong understanding of JavaScript fundamentals
 *             - Communicates technical decisions clearly
 *         improvementSummary:
 *           type: array
 *           items:
 *             type: string
 *           example:
 *             - Improve knowledge of browser rendering
 *             - Practice frontend system design
 *         learningRoadmap:
 *           type: array
 *           items:
 *             type: string
 *           example:
 *             - Study browser rendering and the critical rendering path
 *             - Build a performance-focused React project
 *             - Practice frontend architecture interviews
 *         performanceSummary:
 *           type: string
 *           example: The candidate performed well overall and showed readiness for a junior-to-mid-level frontend role.
 *         topicScores:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/InterviewTopicScore'
 *         startedAt:
 *           type: string
 *           format: date-time
 *         completedAt:
 *           type: string
 *           format: date-time
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /api/v1/interview/{interviewId}/report:
 *   post:
 *     summary: Generate the final interview report
 *     description: Generates and stores the final AI report after all interview questions have been answered. If the report already exists, the saved report is returned without another AI request.
 *     tags:
 *       - Interview Reports
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: interviewId
 *         required: true
 *         schema:
 *           type: string
 *           example: 66b5e1279be7432b1c4ad876
 *         description: MongoDB interview ID
 *     responses:
 *       201:
 *         description: Interview report generated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required:
 *                 - success
 *                 - message
 *                 - data
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Interview report generated successfully.
 *                 data:
 *                   $ref: '#/components/schemas/InterviewReport'
 *       200:
 *         description: Existing interview report retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required:
 *                 - success
 *                 - message
 *                 - data
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Interview report retrieved successfully.
 *                 data:
 *                   $ref: '#/components/schemas/InterviewReport'
 *       400:
 *         description: Interview is incomplete, abandoned, or does not contain all required answers
 *       401:
 *         description: Authentication required
 *       404:
 *         description: Interview not found
 *       409:
 *         description: Interview report is already being generated
 *       500:
 *         description: Report generation or saving failed
 *
 *   get:
 *     summary: Get a generated interview report
 *     description: Retrieves an existing interview report. This endpoint does not generate a new report or make an AI request.
 *     tags:
 *       - Interview Reports
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: interviewId
 *         required: true
 *         schema:
 *           type: string
 *           example: 66b5e1279be7432b1c4ad876
 *         description: MongoDB interview ID
 *     responses:
 *       200:
 *         description: Interview report retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required:
 *                 - success
 *                 - message
 *                 - data
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Interview report retrieved successfully.
 *                 data:
 *                   $ref: '#/components/schemas/InterviewReport'
 *       400:
 *         description: Interview is incomplete, abandoned, or the report is unavailable
 *       401:
 *         description: Authentication required
 *       404:
 *         description: Interview or generated report not found
 *       409:
 *         description: Report is being generated or previous report generation failed
 *       500:
 *         description: Failed to retrieve the interview report
 */