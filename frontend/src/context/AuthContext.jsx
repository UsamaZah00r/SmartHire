import { createContext, useContext, useState, useEffect } from "react";
import { io } from "socket.io-client";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [socket, setSocket] = useState(null);

  const setupSocket = (token) => {
    if (socket) {
      socket.disconnect();
    }

    const newSocket = io("http://localhost:8000", {
      auth: { token },
      withCredentials: true,
    });

    newSocket.on("connect", () => {
      console.log("Socket connected successfully");
    });

    newSocket.on("connect_error", (error) => {
      console.error("Socket connection error:", error);
    });

    setSocket(newSocket);
  };

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");

      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);

        const token = localStorage.getItem("token");
        if (token) {
          setupSocket(token);
        }
      }
    } catch (err) {
      console.error("Error loading user from localStorage:", err);
      setError("Failed to load user data");
      localStorage.removeItem("user");
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (data) => {
    try {
      setUser(data);
      localStorage.setItem("user", JSON.stringify(data));
      localStorage.setItem("token", data.token);
      setError(null);
    } catch (err) {
      console.error("Error saving user to localStorage:", err);
      setError("Failed to save user data");
    }
  };

  const logout = () => {
    if (socket) {
      socket.disconnect();
      setSocket(null);
    }

    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setError(null);
  };

  const updateUserProfile = (updatedUserData) => {
    try {
      setUser((prevUser) => {
        if (!prevUser) return prevUser;

        const updatedUser = {
          ...prevUser,
          ...updatedUserData,
        };

        localStorage.setItem("user", JSON.stringify(updatedUser));
        return updatedUser;
      });
      setError(null);
    } catch (err) {
      console.error("Error updating user profile:", err);
      setError("Failed to update user profile");
    }
  };

  const value = {
    user,
    login,
    logout,
    updateUserProfile,
    loading,
    error,
    isAuthenticated: !!user,
    socket,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
