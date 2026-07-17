/**
 * @swagger
 * tags:
 *   name: Interviews
 *   description: Interview Management APIs
 */

/**
 * @swagger
 * /api/v1/interviews:
 *   post:
 *     summary: Create a new interview
 *     tags: [Interviews]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - jobRole
 *               - experience
 *               - difficulty
 *               - interviewType
 *               - totalQuestions
 *             properties:
 *               jobRole:
 *                 type: string
 *                 example: Frontend Developer
 *               experience:
 *                 type: string
 *                 example: 2 Years
 *               difficulty:
 *                 type: string
 *                 example: Medium
 *               interviewType:
 *                 type: string
 *                 example: Technical
 *               totalQuestions:
 *                 type: integer
 *                 example: 10
 *     responses:
 *       201:
 *         description: Interview created successfully
 *       401:
 *         description: Unauthorized
 */