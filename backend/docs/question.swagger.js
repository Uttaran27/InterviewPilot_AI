/**
 * @swagger
 * /api/v1/questions/{interviewId}/first:
 *   post:
 *     summary: Generate the first interview question
 *     tags:
 *       - Questions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: interviewId
 *         required: true
 *         schema:
 *           type: string
 *         description: Interview ID
 *     responses:
 *       201:
 *         description: First interview question generated successfully.
 *       404:
 *         description: Interview not found.
 */