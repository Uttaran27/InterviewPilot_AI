const axios = require("axios");

const {
  buildResumeAnalysisPrompt,
  buildFirstInterviewQuestionPrompt,
} = require("./ai.prompts");

const {
  parseResumeAnalysis,
  parseInterviewQuestion,
} = require("./ai.parser");

const OPENROUTER_URL =
  "https://openrouter.ai/api/v1/chat/completions";

const callOpenRouter = async (
  prompt,
  {
    temperature = 0.2,
    responseFormat = "json_object",
  } = {}
) => {
  try {
    const response = await axios.post(
      OPENROUTER_URL,
      {
        model: process.env.OPENROUTER_MODEL,
        temperature,
        response_format: {
          type: responseFormat,
        },
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:5000",
          "X-Title": "InterviewPilot AI",
        },
      }
    );

    if (!response.data?.choices?.length) {
      throw new Error(
        "No response received from OpenRouter."
      );
    }

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error(
      "OpenRouter Error:",
      error.response?.data || error.message
    );

    throw error;
  }
};

const analyzeResume = async ({
  sections,
  normalizedText,
}) => {
  const prompt = buildResumeAnalysisPrompt({
    sections,
    normalizedText,
  });

  const content = await callOpenRouter(prompt);

  return parseResumeAnalysis(content);
};

const generateFirstQuestion = async (
  interview
) => {
  const prompt =
    buildFirstInterviewQuestionPrompt({
      interview,
      aiProfile: interview.aiProfileSnapshot,
    });

  const content = await callOpenRouter(prompt, {
    temperature: 0.6,
  });

  return parseInterviewQuestion(content);
};

module.exports = {
  analyzeResume,
  generateFirstQuestion,
};