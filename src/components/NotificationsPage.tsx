import { Bell, CheckCircle, AlertCircle, Info, Calendar, FileText, Users, Settings as SettingsIcon, X } from 'lucide-react';
import { useState } from 'react';

interface Notification {
  id: number;
  type: 'success' | 'warning' | 'info' | 'alert';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  category: 'paper' | 'conference' | 'review' | 'system';
  actionUrl?: string;
}

export function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: 'success',
      title: 'Paper Accepted',
      message: 'Your paper "Deep Learning Approaches for NLP" has been accepted for presentation at AI Conference 2025.',
      timestamp: '2024-11-29T10:30:00',
      read: false,
      category: 'paper'
    },
    {
      id: 2,
      type: 'info',
      title: 'New Review Assignment',
      message: 'You have been assigned to review 2 new papers. Review deadline: December 15, 2024.',
      timestamp: '2024-11-29T09:15:00',
      read: false,
      category: 'review'
    },
    {
      id: 3,
      type: 'warning',
      title: 'Submission Deadline Approaching',
      message: 'Reminder: Paper submission deadline for Climate Summit 2025 is in 3 days.',
      timestamp: '2024-11-28T14:20:00',
      read: true,
      category: 'conference'
    },
    {
      id: 4,
      type: 'info',
      title: 'Conference Schedule Updated',
      message: 'The schedule for AI Conference 2025 has been updated. Please review your session times.',
      timestamp: '2024-11-28T11:45:00',
      read: true,
      category: 'conference'
    },
    {
      id: 5,
      type: 'success',
      title: 'Registration Confirmed',
      message: 'Your registration for Medical Tech Symposium 2025 has been confirmed. Confirmation email sent.',
      timestamp: '2024-11-27T16:30:00',
      read: true,
      category: 'conference'
    },
    {
      id: 6,
      type: 'alert',
      title: 'Review Feedback Received',
      message: 'Your paper has received reviewer feedback. Revision required within 14 days.',
      timestamp: '2024-11-27T13:10:00',
      read: false,
      category: 'review'
    },
    {
      id: 7,
      type: 'info',
      title: 'New Conference Announcement',
      message: 'A new conference "Global AI Summit 2026" has been announced. Early bird registration now open.',
      timestamp: '2024-11-26T10:00:00',
      read: true,
      category: 'conference'
    },
    {
      id: 8,
      type: 'success',
      title: 'Paper Submission Received',
      message: 'Your paper submission for Economics Forum 2025 has been successfully received and is under review.',
      timestamp: '2024-11-25T15:45:00',
      read: true,
      category: 'paper'
    },
    {
      id: 9,
      type: 'warning',
      title: 'Profile Incomplete',
      message: 'Please complete your profile information to enhance your conference experience.',
      timestamp: '2024-11-25T09:20:00',
      read: true,
      category: 'system'
    },
    {
      id: 10,
      type: 'info',
      title: 'Networking Event Scheduled',
      message: 'Join us for a virtual networking session on December 5th at 3:00 PM EST.',
      timestamp: '2024-11-24T14:00:00',
      read: true,
      category: 'conference'
    }
  ]);

  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-6 h-6 text-green-600" />;
      case 'warning':
        return <AlertCircle className="w-6 h-6 text-yellow-600" />;
      case 'info':
        return <Info className="w-6 h-6 text-blue-600" />;
      case 'alert':
        return <AlertCircle className="w-6 h-6 text-red-600" />;
    }
  };

  const getCategoryIcon = (category: Notification['category']) => {
    switch (category) {
      case 'paper':
        return <FileText className="w-4 h-4" />;
      case 'conference':
        return <Calendar className="w-4 h-4" />;
      case 'review':
        return <Users className="w-4 h-4" />;
      case 'system':
        return <SettingsIcon className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return 'bg-green-50 border-green-200';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200';
      case 'info':
        return 'bg-blue-50 border-blue-200';
      case 'alert':
        return 'bg-red-50 border-red-200';
    }
  };

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(notif =>
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(notif => notif.id !== id));
  };

  const filteredNotifications = notifications.filter(notif => {
    const matchesCategory = filterCategory === 'all' || notif.category === filterCategory;
    const matchesReadStatus = !showUnreadOnly || !notif.read;
    return matchesCategory && matchesReadStatus;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    if (diffInHours < 48) return 'Yesterday';
    return date.toLocaleDateString();
  };

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <h1>Notifications</h1>
              {unreadCount > 0 && (
                <span className="px-3 py-1 bg-blue-600 text-white rounded-full text-sm">
                  {unreadCount} new
                </span>
              )}
            </div>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              >
                Mark all as read
              </button>
            )}
          </div>
          <p className="text-gray-600">
            Stay updated with paper submissions, reviews, and conference announcements.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex-1">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setFilterCategory('all')}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    filterCategory === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilterCategory('paper')}
                  className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                    filterCategory === 'paper'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  Papers
                </button>
                <button
                  onClick={() => setFilterCategory('conference')}
                  className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                    filterCategory === 'conference'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Calendar className="w-4 h-4" />
                  Conferences
                </button>
                <button
                  onClick={() => setFilterCategory('review')}
                  className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                    filterCategory === 'review'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Users className="w-4 h-4" />
                  Reviews
                </button>
                <button
                  onClick={() => setFilterCategory('system')}
                  className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                    filterCategory === 'system'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <SettingsIcon className="w-4 h-4" />
                  System
                </button>
              </div>
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showUnreadOnly}
                onChange={(e) => setShowUnreadOnly(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded"
              />
              <span className="text-gray-700">Unread only</span>
            </label>
          </div>
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          {filteredNotifications.length === 0 ? (
            <div className="bg-white rounded-lg shadow-sm p-12 text-center">
              <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="mb-2 text-gray-700">No notifications</h3>
              <p className="text-gray-500">You're all caught up!</p>
            </div>
          ) : (
            filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`bg-white rounded-lg shadow-sm border-l-4 p-6 transition-all ${
                  getTypeColor(notification.type)
                } ${!notification.read ? 'border-l-blue-600' : 'border-l-transparent'}`}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    {getIcon(notification.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <h3 className={!notification.read ? 'text-gray-900' : 'text-gray-700'}>
                          {notification.title}
                        </h3>
                        {!notification.read && (
                          <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                        )}
                      </div>
                      <button
                        onClick={() => deleteNotification(notification.id)}
                        className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    
                    <p className="text-gray-600 mb-3">{notification.message}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          {getCategoryIcon(notification.category)}
                          <span>{notification.category.charAt(0).toUpperCase() + notification.category.slice(1)}</span>
                        </div>
                        <span>{formatTimestamp(notification.timestamp)}</span>
                      </div>
                      
                      {!notification.read && (
                        <button
                          onClick={() => markAsRead(notification.id)}
                          className="text-sm text-blue-600 hover:text-blue-700"
                        >
                          Mark as read
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
