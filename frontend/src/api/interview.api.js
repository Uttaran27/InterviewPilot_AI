import axiosInstance from "./axiosInstance";

export const createInterview = async (data) => {
  const response = await axiosInstance.post(
    "/interviews",
    data
  );

  return response.data;
};

export const generateFirstQuestion = async (
  interviewId
) => {
  const response = await axiosInstance.post(
    `/interviews/${interviewId}/first`
  );

  return response.data.data;
};

export const generateNextQuestion = async (
  interviewId
) => {
  const response = await axiosInstance.post(
    `/interviews/${interviewId}/next`
  );

  return response.data;
};

export const submitAnswer = async ({
  questionId,
  answer,
  durationSeconds,
}) => {
  const response = await axiosInstance.post(
    `/questions/${questionId}/answer`,
    {
      answer,
      durationSeconds,
    }
  );

  return response.data;
};

export const generateInterviewReport = async (
  interviewId
) => {
  const response = await axiosInstance.post(
    `/interviews/${interviewId}/report`
  );

  return response.data;
};

export const getInterviewReport = async (
  interviewId
) => {
  const response = await axiosInstance.get(
    `/interviews/${interviewId}/report`
  );

  return response.data;
};

export const getInterviewHistory =
  async () => {
    const response =
      await axiosInstance.get(
        "/interviews/history"
      );

    return response.data;
  };

export const getInterviewHistoryById =
  async (interviewId) => {
    const response =
      await axiosInstance.get(
        `/interviews/${interviewId}/history`
      );

    return response.data;
  };