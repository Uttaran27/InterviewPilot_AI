import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  getCurrentUser,
  loginUser,
  signupUser,
} from "../api/auth.api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem(
      "interviewPilotUser"
    );

    if (!savedUser) {
      return null;
    }

    try {
      return JSON.parse(savedUser);
    } catch {
      localStorage.removeItem(
        "interviewPilotUser"
      );

      return null;
    }
  });

  const [token, setToken] = useState(() =>
    localStorage.getItem(
      "interviewPilotToken"
    )
  );

  const [isLoading, setIsLoading] =
    useState(true);

  const saveSession = (
    newToken,
    newUser
  ) => {
    localStorage.setItem(
      "interviewPilotToken",
      newToken
    );

    localStorage.setItem(
      "interviewPilotUser",
      JSON.stringify(newUser)
    );

    setToken(newToken);
    setUser(newUser);
  };

  const clearSession = () => {
    localStorage.removeItem(
      "interviewPilotToken"
    );

    localStorage.removeItem(
      "interviewPilotUser"
    );

    setToken(null);
    setUser(null);
  };

  const login = async (credentials) => {
    const response = await loginUser(
      credentials
    );

    const authData = response.data;

    if (!authData?.token || !authData?.user) {
      throw new Error(
        "The login response does not contain a token and user."
      );
    }

    saveSession(
      authData.token,
      authData.user
    );

    return response;
  };

  const signup = async (formData) => {
    const response = await signupUser(
      formData
    );

    const authData = response.data;

    if (
      authData?.token &&
      authData?.user
    ) {
      saveSession(
        authData.token,
        authData.user
      );
    }

    return response;
  };

  const logout = () => {
    clearSession();
  };

  useEffect(() => {
    const verifySession = async () => {
      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        const response =
          await getCurrentUser();

        const currentUser =
          response.data?.user ??
          response.data;
        
        if (!currentUser) {
          throw new Error(
            "The current-user response does not contain a user."
          );
        }

        setUser(currentUser);

        localStorage.setItem(
          "interviewPilotUser",
          JSON.stringify(currentUser)
        );
      } catch {
        clearSession();
      } finally {
        setIsLoading(false);
      }
    };

    verifySession();
  }, [token]);

  const value = useMemo(
    () => ({
      user,
      token,
      isLoading,
      isAuthenticated: Boolean(
        token && user
      ),
      login,
      signup,
      logout,
    }),
    [user, token, isLoading]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider."
    );
  }

  return context;
};