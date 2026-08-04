import axiosInstance from "./axiosInstance";

export const signupUser = async (payload) => {
  const response = await axiosInstance.post(
    "/auth/signup",
    payload
  );

  return response.data;
};

export const loginUser = async (payload) => {
  const response = await axiosInstance.post(
    "/auth/login",
    payload
  );

  return response.data;
};

export const getCurrentUser = async () => {
  const response = await axiosInstance.get(
    "/auth/me"
  );

  return response.data;
};