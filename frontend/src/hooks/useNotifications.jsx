import { useState, useEffect } from "react";
import axios from "axios";
import { io } from "socket.io-client";

export const useNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    try {
      const token = localStorage.getItem("token");
      console.log("Fetching notifications with token:", !!token);

      const response = await axios.get("http://localhost:8000/notification", {
        withCredentials: true,
      });

      
      setNotifications(response.data);
    } catch (error) {
      console.error("Error fetching notifications:", error);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (notificationId) => {
    try {
      await axios.patch(
        `http://localhost:8000/notification/${notificationId}/read`,
        {},
        { withCredentials: true }
      );

      setNotifications((prev) =>
        prev.map((notif) =>
          notif._id === notificationId ? { ...notif, isRead: true } : notif
        )
      );
    } catch (error) {
      console.error("Error marking notification as read:", error);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setLoading(false);
      return;
    }

    fetchNotifications();

    const socket = io("http://localhost:8000", {
      auth: { token },
      withCredentials: true,
    });

    socket.on("connect", () => {
      console.log("Socket connected successfully");
    });

    socket.on("new_notification", (notification) => {
      
      setNotifications((prev) => [notification, ...prev]);
    });

    socket.on("connect_error", (error) => {
      console.error("Socket connection error:", error);
    });

    return () => {
      socket.close();
    };
  }, []);

  return {
    notifications,
    loading,
    markAsRead,
    refetch: fetchNotifications,
  };
};
