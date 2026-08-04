/**
 * @swagger
 * /api/v1/interviews/{interviewId}/first:
 *   post:
 *     summary: Generate the first interview question
 *     description: Generates the first AI interview question using the candidate's resume profile and interview configuration.
 *     tags:
 *       - Questions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: interviewId
 *         required: true
 *         description: MongoDB ID of the interview
 *         schema:
 *           type: string
 *           example: 68821c2f4f8c9d0012345678
 *     responses:
 *       201:
 *         description: First interview question generated successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: First interview question generated successfully.
 *                 data:
 *                   $ref: '#/components/schemas/InterviewQuestion'
 *       400:
 *         description: Invalid interview ID or interview state.
 *       401:
 *         description: Authentication required.
 *       404:
 *         description: Interview not found.
 *
 * /api/v1/interviews/{interviewId}/next:
 *   post:
 *     summary: Generate the next adaptive interview question
 *     description: Generates the next question using previous questions, candidate answers, AI evaluation scores, strengths, and improvement areas.
 *     tags:
 *       - Questions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: interviewId
 *         required: true
 *         description: MongoDB ID of the interview
 *         schema:
 *           type: string
 *           example: 68821c2f4f8c9d0012345678
 *     responses:
 *       201:
 *         description: Next interview question generated successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Next interview question generated successfully.
 *                 data:
 *                   type: object
 *                   properties:
 *                     question:
 *                       $ref: '#/components/schemas/InterviewQuestion'
 *                     progress:
 *                       type: object
 *                       properties:
 *                         completedQuestions:
 *                           type: integer
 *                           example: 1
 *                         totalQuestions:
 *                           type: integer
 *                           example: 5
 *                         remainingQuestions:
 *                           type: integer
 *                           example: 4
 *       400:
 *         description: Current question is unanswered, interview is completed, or first question has not been generated.
 *       401:
 *         description: Authentication required.
 *       404:
 *         description: Interview or latest answer evaluation not found.
 *       409:
 *         description: The next question has already been generated.
 *
 * components:
 *   schemas:
 *     InterviewQuestion:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           example: 68821d9a4f8c9d0012345680
 *         interviewId:
 *           type: string
 *           example: 68821c2f4f8c9d0012345678
 *         questionNumber:
 *           type: integer
 *           example: 2
 *         question:
 *           type: string
 *           example: How would you optimize unnecessary re-renders in a React application?
 *         topic:
 *           type: string
 *           example: React Performance
 *         difficulty:
 *           type: string
 *           enum:
 *             - easy
 *             - medium
 *             - hard
 *           example: medium
 *         hints:
 *           type: array
 *           items:
 *             type: string
 *           example:
 *             - Consider component memoization
 *             - Think about callback and value references
 *         generationReason:
 *           type: string
 *           example: The previous answer showed strong React fundamentals, so the next question explores performance optimization.
 *         isAnswered:
 *           type: boolean
 *           example: false
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */