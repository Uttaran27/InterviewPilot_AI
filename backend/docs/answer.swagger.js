/**
 * @swagger
 * /api/v1/questions/{questionId}/answer:
 *   post:
 *     summary: Submit and evaluate an interview answer
 *     description: Submits an answer for an interview question and evaluates it using AI.
 *     tags:
 *       - Answers
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: questionId
 *         required: true
 *         description: MongoDB ID of the interview question
 *         schema:
 *           type: string
 *           example: 68821c2f4f8c9d0012345678
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - answer
 *             properties:
 *               answer:
 *                 type: string
 *                 example: I would create a reusable custom hook using useState and useEffect. The hook would manage loading, error and data states while cancelling pending requests using AbortController.
 *               durationSeconds:
 *                 type: integer
 *                 minimum: 0
 *                 example: 120
 *     responses:
 *       201:
 *         description: Answer submitted and evaluated successfully.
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
 *                   example: Answer submitted and evaluated successfully.
 *                 data:
 *                   type: object
 *                   properties:
 *                     answer:
 *                       type: object
 *                       properties:
 *                         id:
 *                           type: string
 *                         interviewId:
 *                           type: string
 *                         questionId:
 *                           type: string
 *                         answer:
 *                           type: string
 *                         score:
 *                           type: number
 *                           example: 8
 *                         feedback:
 *                           type: string
 *                         idealAnswer:
 *                           type: string
 *                         strengths:
 *                           type: array
 *                           items:
 *                             type: string
 *                         improvements:
 *                           type: array
 *                           items:
 *                             type: string
 *                         durationSeconds:
 *                           type: integer
 *                         answeredAt:
 *                           type: string
 *                           format: date-time
 *                     followUpNeeded:
 *                       type: boolean
 *                       example: true
 *                     interviewProgress:
 *                       type: object
 *                       properties:
 *                         completedQuestions:
 *                           type: integer
 *                           example: 1
 *                         totalQuestions:
 *                           type: integer
 *                           example: 5
 *                         currentQuestionIndex:
 *                           type: integer
 *                           example: 1
 *                         status:
 *                           type: string
 *                           example: in_progress
 *                         isComplete:
 *                           type: boolean
 *                           example: false
 *       400:
 *         description: Invalid request or interview already completed.
 *       401:
 *         description: Authentication required.
 *       403:
 *         description: User is not authorized to answer this question.
 *       404:
 *         description: Question or interview not found.
 *       409:
 *         description: Question has already been answered.
 */