import {
  useMutation,
  useQuery,
} from "@tanstack/react-query";

import {
  createInterview,
  generateFirstQuestion,
  generateInterviewReport,
  generateNextQuestion,
  submitAnswer,
  getInterviewReport,
  getInterviewHistory,
  getInterviewHistoryById,
} from "../api/interview.api";

export const useCreateInterview = () => {
  return useMutation({
    mutationFn: createInterview,
  });
};

export const useFirstQuestion = (
  interviewId
) => {
  return useQuery({
    queryKey: [
      "interview",
      interviewId,
      "first-question",
    ],

    queryFn: () =>
      generateFirstQuestion(interviewId),

    enabled: Boolean(interviewId),

    staleTime: Infinity,

    gcTime: 30 * 60 * 1000,

    refetchOnWindowFocus: false,

    refetchOnReconnect: false,

    refetchOnMount: false,

    retry: 1,
  });
};

export const useGenerateNextQuestion = () => {
  return useMutation({
    mutationFn: generateNextQuestion,
  });
};

export const useSubmitAnswer = () => {
  return useMutation({
    mutationFn: submitAnswer,
  });
};

export const useGenerateInterviewReport =
  () => {
    return useMutation({
      mutationFn:
        generateInterviewReport,
    });
  };

export const useInterviewReport = (
  interviewId
) => {
  return useQuery({
    queryKey: [
      "interview",
      interviewId,
      "report",
    ],

    queryFn: () =>
      getInterviewReport(interviewId),

    enabled: Boolean(interviewId),

    staleTime: 5 * 60 * 1000,

    refetchOnWindowFocus: false,

    retry: 1,
  });
};

export const useInterviewHistory = () => {
  return useQuery({
    queryKey: ["interview-history"],
    queryFn: getInterviewHistory,
    staleTime: 2 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};

export const useInterviewHistoryById = (
  interviewId
) => {
  return useQuery({
    queryKey: [
      "interview-history",
      interviewId,
    ],
    queryFn: () =>
      getInterviewHistoryById(
        interviewId
      ),
    enabled: Boolean(interviewId),
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};