import React, { useState } from "react";
import {
  Bell,
  ChevronLeft,
  CheckCircle,
  Clock,
  FileText,
  UserPlus,
} from "lucide-react";
import { useNotifications } from "../../src/hooks/useNotifications";

const NotificationsPage = () => {
  const { notifications, markAsRead } = useNotifications();

  const [filter, setFilter] = useState("all");

  const filteredNotifications = notifications.filter((notif) => {
    if (filter === "unread") return !notif.isRead;
    if (filter === "read") return notif.isRead;
    return true;
  });

  const handleMarkAllAsRead = async () => {
    const unreadNotifications = notifications.filter((n) => !n.isRead);
    for (const notif of unreadNotifications) {
      await markAsRead(notif._id);
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case "application":
        return <FileText className="h-5 w-5 text-blue-500" />;
      case "new_user":
        return <UserPlus className="h-5 w-5 text-green-500" />;
      case "status_change":
        return <CheckCircle className="h-5 w-5 text-purple-500" />;
      case "login":
      case "logout":
        return <Clock className="h-5 w-5 text-orange-500" />;
      case "profile_update":
        return <UserPlus className="h-5 w-5 text-indigo-500" />;
      case "welcome":
        return <Bell className="h-5 w-5 text-green-500" />;
      default:
        return <Bell className="h-5 w-5 text-gray-500" />;
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case "application":
        return "Job Application";
      case "new_user":
        return "New User";
      case "status_change":
        return "Status Update";
      case "login":
        return "Login";
      case "logout":
        return "Logout";
      case "profile_update":
        return "Profile Update";
      case "welcome":
        return "Welcome";
      default:
        return "Notification";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                  <Bell className="h-6 w-6 mr-3 text-indigo-600" />
                  Notifications
                </h1>
                <p className="text-gray-600 mt-1">
                  Manage your notifications and stay updated
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              {notifications.some((n) => !n.isRead) && (
                <button
                  onClick={handleMarkAllAsRead}
                  className="px-4 py-2 text-sm bg-indigo-100 text-indigo-700 rounded-md hover:bg-indigo-200 transition"
                >
                  Mark All as Read
                </button>
              )}

              <div className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                {notifications.length} total
              </div>
            </div>
          </div>

          <div className="flex space-x-1 mt-6 border-b border-gray-200">
            {[
              { key: "all", label: "All", count: notifications.length },
              {
                key: "unread",
                label: "Unread",
                count: notifications.filter((n) => !n.isRead).length,
              },
              {
                key: "read",
                label: "Read",
                count: notifications.filter((n) => n.isRead).length,
              },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                className={`px-4 py-2 text-sm font-medium rounded-t-lg transition ${
                  filter === tab.key
                    ? "bg-white border-t border-l border-r border-gray-200 text-indigo-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab.label} {tab.count > 0 && `(${tab.count})`}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
            <div className="text-2xl font-bold text-gray-900">
              {notifications.length}
            </div>
            <div className="text-sm text-gray-600">Total Notifications</div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {notifications.filter((n) => !n.isRead).length}
            </div>
            <div className="text-sm text-gray-600">Unread</div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
            <div className="text-2xl font-bold text-green-600">
              {notifications.filter((n) => n.isRead).length}
            </div>
            <div className="text-sm text-gray-600">Read</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mt-6">
          {filteredNotifications.length === 0 ? (
            <div className="text-center py-12">
              <Bell className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No notifications found
              </h3>
              <p className="text-gray-500">
                {filter === "all"
                  ? "You don't have any notifications yet."
                  : `No ${filter} notifications found.`}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {filteredNotifications.map((notification) => (
                <div
                  key={notification._id}
                  className={`p-6 hover:bg-gray-50 transition ${
                    !notification.isRead ? "bg-blue-50" : ""
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    {/* Icon */}
                    <div className="shrink-0">
                      {getNotificationIcon(notification.type)}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {notification.title}
                        </h3>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {getTypeLabel(notification.type)}
                        </span>
                      </div>

                      <p className="text-gray-600 mb-3">
                        {notification.message}
                      </p>

                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">
                          {new Date(notification.createdAt).toLocaleString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            }
                          )}
                        </span>

                        <div className="flex items-center space-x-3">
                          {!notification.isRead && (
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              New
                            </span>
                          )}

                          <button
                            onClick={() => markAsRead(notification._id)}
                            className="text-sm text-indigo-600 hover:text-indigo-800 transition"
                            disabled={notification.isRead}
                          >
                            {notification.isRead ? "Read" : "Mark as Read"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;
