import {
  useMutation,
  useQuery,
} from "@tanstack/react-query";

import {
  uploadResume,
  getLatestResume,
  getResumeHistory,
} from "../api/resume.api";

export const useResumeUpload = () => {
  return useMutation({
    mutationFn: uploadResume,
  });
};

export const useLatestResume = () => {
  return useQuery({
    queryKey: ["latest-resume"],
    queryFn: getLatestResume,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};

export const useResumeHistory = () => {
  return useQuery({
    queryKey: ["resume-history"],
    queryFn: getResumeHistory,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};