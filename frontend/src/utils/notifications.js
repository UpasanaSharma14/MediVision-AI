// Get all notifications
export const getNotifications = () => {
  return JSON.parse(localStorage.getItem("notifications")) || [];
};

// Add a new notification
export const addNotification = (title) => {
  const notifications = getNotifications();

  notifications.unshift({
    id: Date.now(),
    title,
    time: new Date().toLocaleString(),
    read: false,
  });

  localStorage.setItem(
    "notifications",
    JSON.stringify(notifications)
  );
};

// Mark all notifications as read
export const markAllRead = () => {
  const notifications = getNotifications().map((notification) => ({
    ...notification,
    read: true,
  }));

  localStorage.setItem(
    "notifications",
    JSON.stringify(notifications)
  );
};