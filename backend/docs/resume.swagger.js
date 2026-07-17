/**
 * @swagger
 * tags:
 *   name: Resume
 *   description: Resume Management APIs
 */

/**
 * @swagger
 * /api/v1/resume/upload:
 *   post:
 *     summary: Upload a resume PDF
 *     tags: [Resume]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - resume
 *             properties:
 *               resume:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Resume uploaded successfully.
 *       400:
 *         description: Invalid request.
 *       401:
 *         description: Unauthorized.
 */