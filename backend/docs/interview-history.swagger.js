/**
 * @swagger
 * components:
 *   schemas:
 *     InterviewHistoryListItem:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: 6a675fd18468f65b1b0571eb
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
 *         score:
 *           type: number
 *           minimum: 0
 *           maximum: 10
 *           example: 7.5
 *         recommendation:
 *           type: string
 *           enum:
 *             - Strong Hire
 *             - Hire
 *             - Borderline
 *             - No Hire
 *           example: Hire
 *         reportStatus:
 *           type: string
 *           enum:
 *             - not_generated
 *             - generating
 *             - generated
 *             - failed
 *           example: generated
 *         completedAt:
 *           type: string
 *           format: date-time
 *           example: 2026-07-27T08:30:00.000Z
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: 2026-07-27T08:00:00.000Z
 *
 *     InterviewHistoryAnswer:
 *       type: object
 *       nullable: true
 *       properties:
 *         id:
 *           type: string
 *           example: 6a675fd18468f65b1b0571ff
 *         answer:
 *           type: string
 *           example: A closure is created when a function remembers variables from its lexical scope.
 *         score:
 *           type: number
 *           minimum: 0
 *           maximum: 10
 *           example: 8
 *         feedback:
 *           type: string
 *           example: Good explanation, but a practical example would make the answer stronger.
 *         idealAnswer:
 *           type: string
 *           example: A closure is the combination of a function and the lexical environment in which it was created.
 *         strengths:
 *           type: array
 *           items:
 *             type: string
 *           example:
 *             - Correctly explained lexical scope
 *             - Used clear terminology
 *         improvements:
 *           type: array
 *           items:
 *             type: string
 *           example:
 *             - Include a code example
 *             - Explain real-world use cases
 *         durationSeconds:
 *           type: integer
 *           minimum: 0
 *           example: 95
 *         followUpNeeded:
 *           type: boolean
 *           example: false
 *
 *     InterviewHistoryQuestion:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           example: 6a675fd18468f65b1b0571ee
 *         questionNumber:
 *           type: integer
 *           example: 1
 *         question:
 *           type: string
 *           example: Explain JavaScript closures and provide a practical example.
 *         topic:
 *           type: string
 *           example: JavaScript
 *         difficulty:
 *           type: string
 *           enum:
 *             - easy
 *             - medium
 *             - hard
 *           example: medium
 *         generationReason:
 *           type: string
 *           example: Initial interview question
 *         hints:
 *           type: array
 *           items:
 *             type: string
 *           example:
 *             - Think about lexical scope
 *             - Mention inner and outer functions
 *         expectedAnswer:
 *           type: string
 *           example: The answer should explain lexical scope, retained variables, and common use cases.
 *         answer:
 *           $ref: '#/components/schemas/InterviewHistoryAnswer'
 *
 *     InterviewHistoryDetails:
 *       type: object
 *       properties:
 *         interview:
 *           $ref: '#/components/schemas/InterviewReport'
 *         questions:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/InterviewHistoryQuestion'
 */

/**
 * @swagger
 * /api/v1/interviews/history:
 *   get:
 *     summary: Get interview report history
 *     description: Returns all interviews belonging to the authenticated user that have a successfully generated report.
 *     tags:
 *       - Interview History
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Interview history retrieved successfully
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
 *                   example: Interview history retrieved successfully.
 *                 data:
 *                   type: object
 *                   properties:
 *                     interviews:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/InterviewHistoryListItem'
 *                     count:
 *                       type: integer
 *                       example: 3
 *       401:
 *         description: Authentication required
 *       500:
 *         description: Failed to retrieve interview history
 */

/**
 * @swagger
 * /api/v1/interviews/{interviewId}/history:
 *   get:
 *     summary: Get interview history details
 *     description: Returns one completed interview report together with all interview questions, candidate answers, scores, feedback, strengths, improvements, and ideal answers.
 *     tags:
 *       - Interview History
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: interviewId
 *         required: true
 *         description: MongoDB interview ID
 *         schema:
 *           type: string
 *           example: 6a675fd18468f65b1b0571eb
 *     responses:
 *       200:
 *         description: Interview history details retrieved successfully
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
 *                   example: Interview history retrieved successfully.
 *                 data:
 *                   $ref: '#/components/schemas/InterviewHistoryDetails'
 *       400:
 *         description: Invalid interview ID
 *       401:
 *         description: Authentication required
 *       404:
 *         description: Interview report history not found
 *       500:
 *         description: Failed to retrieve interview history details
 */