import axiosInstance from "./axiosInstance";

export const uploadResume = async (file) => {
  const formData = new FormData();

  formData.append("resume", file);

  const response = await axiosInstance.post(
    "/resume/upload",
    formData
  );

  return response.data;
};

export const getLatestResume = async () => {
  const response =
    await axiosInstance.get(
      "/resume/latest"
    );

  return response.data;
};

export const getResumeHistory =
  async () => {
    const response =
      await axiosInstance.get(
        "/resume"
      );

    return response.data;
  };