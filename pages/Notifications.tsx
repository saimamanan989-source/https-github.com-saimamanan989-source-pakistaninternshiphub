import React, { useEffect } from 'react';
import { useNotification } from '../context/NotificationContext';
import { Bell, Trash2, CheckCircle, Info, AlertTriangle, XCircle, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Notifications: React.FC = () => {
  const { notifications, markAsRead, clearNotifications } = useNotification();
  const navigate = useNavigate();

  // Mark all notifications as read when the page opens
  useEffect(() => {
    markAsRead();
  }, [markAsRead]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'error': return <XCircle className="w-5 h-5 text-red-500" />;
      default: return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-500 hover:text-black mb-6 transition-colors font-medium"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </button>

      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
        {notifications.length > 0 && (
          <button 
            onClick={clearNotifications}
            className="flex items-center text-sm font-medium text-red-600 hover:text-red-800 bg-red-50 px-4 py-2 rounded-lg transition-colors hover:bg-red-100"
          >
            <Trash2 className="w-4 h-4 mr-2" /> Clear All
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
          <div className="bg-gray-50 p-6 rounded-full mb-4">
            <Bell className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-lg font-bold text-gray-900">No notifications yet</h3>
          <p className="text-gray-500 mt-1">We'll notify you when something important happens.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {notifications.map((notification) => (
            <div 
              key={notification.id} 
              className={`p-6 bg-white rounded-xl shadow-sm border border-gray-100 flex gap-4 transition-all hover:shadow-md relative overflow-hidden`}
            >
              {/* Status Indicator for previous unread state can be subtle if needed, 
                  but since we mark as read on mount, we display them normally. 
                  We can style based on type. */}
              
              <div className="flex-shrink-0 mt-1">
                {getIcon(notification.type)}
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-gray-900">{notification.title}</h3>
                  <span className="text-xs text-gray-400 whitespace-nowrap ml-4">
                    {new Date(notification.timestamp).toLocaleString()}
                  </span>
                </div>
                <p className="text-gray-600 leading-relaxed text-sm">{notification.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};