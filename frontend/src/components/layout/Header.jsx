import React, { useState, useRef, useEffect } from "react";
import {
  Bell,
  Search,
  ChevronDown,
  Menu,
  LogOut,
  Settings,
  User,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useNotifications } from "../../hooks/useNotifications";
import { useAuth } from "../../context/AuthContext";

const Header = ({ onMenuClick }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const dropdownRef = useRef(null);
  const notificationRef = useRef(null);
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { notifications, markAsRead } = useNotifications();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
      if (
        notificationRef.current &&
        !notificationRef.current.contains(e.target)
      ) {
        setNotificationOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <header className="fixed top-0 left-0 md:left-64 right-0 h-16 bg-white border-b border-gray-300 shadow-md flex items-center justify-between px-4 md:px-6 z-30">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="text-gray-800 hover:text-indigo-600 transition"
        >
          <Menu size={24} />
        </button>
      </div>

      <div className="hidden sm:flex flex-1 justify-center px-4 md:px-8">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-600" />
          <input
            type="text"
            placeholder="Search anything..."
            className="w-full border border-gray-300 bg-white text-gray-900 rounded-md py-2 pl-10 pr-3 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        <div className="relative" ref={notificationRef}>
          <button
            onClick={() => setNotificationOpen(!notificationOpen)}
            className="relative text-gray-800 hover:text-indigo-600 transition p-1"
          >
            <Bell size={22} />

            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>

          {notificationOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 shadow-xl rounded-lg z-50">
              <div className="p-4 border-b flex justify-between items-center bg-gray-50 rounded-t-lg">
                <h3 className="font-semibold text-gray-900">Notifications</h3>
                {unreadCount > 0 && (
                  <span className="text-xs bg-indigo-100 text-indigo-800 px-2 py-1 rounded-full">
                    {unreadCount} unread
                  </span>
                )}
              </div>

              <div className="max-h-64 overflow-y-auto">
                {notifications.length > 0 ? (
                  notifications.map((notif) => (
                    <div
                      key={notif._id}
                      className={`p-3 hover:bg-gray-50 cursor-pointer border-b transition-colors ${
                        !notif.isRead
                          ? "bg-blue-50 border-l-4 border-l-blue-500"
                          : "border-l-4 border-l-transparent"
                      }`}
                      onClick={() => markAsRead(notif._id)}
                    >
                      <div className="flex justify-between items-start">
                        <p className="font-medium text-gray-800 text-sm flex-1">
                          {notif.title}
                        </p>
                        {!notif.isRead && (
                          <span className="w-2 h-2 bg-blue-500 rounded-full ml-2 mt-1 shrink-0"></span>
                        )}
                      </div>
                      <p className="text-gray-600 text-xs mt-1">
                        {notif.message}
                      </p>
                      <p className="text-gray-400 text-xs mt-1">
                        {new Date(notif.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}{" "}
                        •
                        {new Date(notif.createdAt).toLocaleTimeString("en-US", {
                          hour: "2-digit",
                          minute: "2-digit",
                          hour12: true,
                        })}
                      </p>
                    </div>
                  ))
                ) : (
                  <div className="p-6 text-center text-gray-500 text-sm">
                    <Bell size={32} className="mx-auto mb-2 text-gray-300" />
                    No notifications yet
                  </div>
                )}
              </div>

              {notifications.length > 0 && (
                <div className="p-2 border-t bg-gray-50 rounded-b-lg">
                  <button
                    onClick={() => {
                      navigate("/notifications");
                      setNotificationOpen(false);
                    }}
                    className="w-full text-center text-xs text-indigo-600 hover:text-indigo-800 font-medium py-2"
                  >
                    View All Notifications
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition"
          >
            <img
              src={
                user?.profile?.avatar ||
                "https://png.pngtree.com/png-clipart/20200224/original/pngtree-avatar-icon-profile-icon-member-login-vector-isolated-pngimage_5247852.jpg"
              }
              alt="Profile"
              className="h-9 w-9 rounded-full border-2 border-indigo-500 object-cover"
            />
            <div className="hidden sm:flex items-center text-gray-900">
              <div className="text-left mr-1">
                <p className="text-sm font-medium">{user?.name}</p>
                <p className="text-xs text-gray-500">{user?.email}</p>
              </div>
              <ChevronDown
                size={16}
                className={`transition ${dropdownOpen ? "rotate-180" : ""}`}
              />
            </div>
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 shadow-lg rounded-lg z-50 overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-300 bg-gray-50">
                <p className="text-sm font-medium text-gray-800">
                  {user?.name}
                </p>
                <p className="text-xs text-gray-500 truncate">{user?.email}</p>
              </div>

              <button
                onClick={() => {
                  navigate("/profile");
                  setDropdownOpen(false);
                }}
                className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-800 hover:bg-gray-100 transition"
              >
                <User size={16} />
                Profile
              </button>

              <button
                onClick={() => {
                  navigate("/settings");
                  setDropdownOpen(false);
                }}
                className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-800 hover:bg-gray-100 transition"
              >
                <Settings size={16} />
                Settings
              </button>

              <div className="border-t border-gray-300 my-1" />

              <button
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
