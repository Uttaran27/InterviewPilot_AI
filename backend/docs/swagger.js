const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "InterviewPilot AI API",
      version: "1.0.0",
      description: "API documentation for InterviewPilot AI",
    },

    servers: [
      {
        url: "http://localhost:5000",
      },
    ],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },

    // 👇 ADD THIS
    security: [
      {
        bearerAuth: [],
      },
    ],
  },

  apis: ["./docs/*.js"],
};

module.exports = swaggerJsdoc(options);