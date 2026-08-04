/**
 * @swagger
 * components:
 *   schemas:
 *     ResumeAIProfile:
 *       type: object
 *       properties:
 *         candidateName:
 *           type: string
 *           example: Uttaran Bhattacharyya
 *         recommendedRole:
 *           type: string
 *           example: Frontend Developer
 *         experience:
 *           type: number
 *           example: 2
 *         skills:
 *           type: array
 *           items:
 *             type: string
 *           example:
 *             - JavaScript
 *             - React
 *             - Node.js
 *             - MongoDB
 *         projects:
 *           type: array
 *           items:
 *             type: string
 *           example:
 *             - InterviewPilot AI
 *             - NeuralFlow AI Studio
 *         strengths:
 *           type: array
 *           items:
 *             type: string
 *           example:
 *             - Strong frontend development experience
 *             - Good understanding of React
 *         weakAreas:
 *           type: array
 *           items:
 *             type: string
 *           example:
 *             - Frontend system design
 *             - Automated testing
 *
 *     StoredResume:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           example: 6a675fd18468f65b1b0572aa
 *         originalFileName:
 *           type: string
 *           example: uttaran-resume.pdf
 *         storedFileName:
 *           type: string
 *           example: resume-1722067200000.pdf
 *         filePath:
 *           type: string
 *           example: uploads/resumes/resume-1722067200000.pdf
 *         fileSize:
 *           type: integer
 *           example: 245760
 *         mimeType:
 *           type: string
 *           example: application/pdf
 *         status:
 *           type: string
 *           enum:
 *             - UPLOADED
 *             - ANALYZED
 *           example: ANALYZED
 *         aiProfile:
 *           $ref: '#/components/schemas/ResumeAIProfile'
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: 2026-07-27T07:30:00.000Z
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           example: 2026-07-27T07:31:00.000Z
 */

/**
 * @swagger
 * /api/v1/resume/latest:
 *   get:
 *     summary: Get the latest uploaded resume
 *     description: Returns the authenticated user's most recently uploaded resume. This allows the resume to remain available after logout and login.
 *     tags:
 *       - Resume
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Latest resume lookup completed successfully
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
 *                   example: Latest resume retrieved successfully.
 *                 data:
 *                   type: object
 *                   properties:
 *                     resume:
 *                       allOf:
 *                         - $ref: '#/components/schemas/StoredResume'
 *                       nullable: true
 *             examples:
 *               resumeFound:
 *                 summary: Resume found
 *                 value:
 *                   success: true
 *                   message: Latest resume retrieved successfully.
 *                   data:
 *                     resume:
 *                       id: 6a675fd18468f65b1b0572aa
 *                       originalFileName: uttaran-resume.pdf
 *                       storedFileName: resume-1722067200000.pdf
 *                       filePath: uploads/resumes/resume-1722067200000.pdf
 *                       fileSize: 245760
 *                       mimeType: application/pdf
 *                       status: ANALYZED
 *                       aiProfile:
 *                         candidateName: Uttaran Bhattacharyya
 *                         recommendedRole: Frontend Developer
 *                         experience: 2
 *                         skills:
 *                           - JavaScript
 *                           - React
 *                         projects:
 *                           - InterviewPilot AI
 *                         strengths:
 *                           - Strong React knowledge
 *                         weakAreas:
 *                           - Automated testing
 *                       createdAt: 2026-07-27T07:30:00.000Z
 *                       updatedAt: 2026-07-27T07:31:00.000Z
 *               noResume:
 *                 summary: No resume uploaded
 *                 value:
 *                   success: true
 *                   message: No uploaded resume was found.
 *                   data:
 *                     resume: null
 *       401:
 *         description: Authentication required
 *       500:
 *         description: Failed to retrieve the latest resume
 */

/**
 * @swagger
 * /api/v1/resume:
 *   get:
 *     summary: Get uploaded resume history
 *     description: Returns all resumes uploaded by the authenticated user, ordered from newest to oldest.
 *     tags:
 *       - Resume
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Resume history retrieved successfully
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
 *                   example: Resume history retrieved successfully.
 *                 data:
 *                   type: object
 *                   properties:
 *                     resumes:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/StoredResume'
 *                     count:
 *                       type: integer
 *                       example: 2
 *       401:
 *         description: Authentication required
 *       500:
 *         description: Failed to retrieve resume history
 */