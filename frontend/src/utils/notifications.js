// Get all notifications for the current user
export const getNotifications = (userEmail) => {
  if (!userEmail) return [];

  const key = `notifications_${userEmail}`;

  return JSON.parse(localStorage.getItem(key)) || [];
};


// Add a new notification for the current user
export const addNotification = (title, userEmail) => {
  if (!userEmail) return;

  const key = `notifications_${userEmail}`;

  const notifications = getNotifications(userEmail);

  notifications.unshift({
    id: Date.now(),
    title,
    time: new Date().toLocaleString(),
    read: false,
  });

  localStorage.setItem(
    key,
    JSON.stringify(notifications)
  );
};


// Mark all notifications as read for the current user
export const markAllRead = (userEmail) => {
  if (!userEmail) return;

  const key = `notifications_${userEmail}`;

  const notifications = getNotifications(userEmail).map(
    (notification) => ({
      ...notification,
      read: true,
    })
  );

  localStorage.setItem(
    key,
    JSON.stringify(notifications)
  );
};