import { Home, Calendar, FileText, MessageSquare, BarChart3, Settings, Users, LogOut, Menu, X, ChevronDown, ClipboardList, UserCheck, BookOpen, Bell, MapPin, FileCheck, Award } from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  userRole: 'admin' | 'participant';
  setUserRole: (role: 'admin' | 'participant') => void;
  onLogout: () => void;
}

export function Sidebar({ currentPage, setCurrentPage, userRole, setUserRole, onLogout }: SidebarProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);

  const participantMenuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'conferences', label: 'Conferences', icon: Calendar },
    { id: 'submit', label: 'Submit Paper', icon: FileText },
    { id: 'reviews', label: 'My Reviews', icon: MessageSquare },
    { id: 'schedule', label: 'Schedule', icon: ClipboardList },
    { id: 'attendees', label: 'Attendees', icon: Users },
    { id: 'publications', label: 'Publications', icon: BookOpen },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'dashboard', label: 'Metrics', icon: BarChart3 }
  ];

  const adminMenuItems = [
    ...participantMenuItems,
    { id: 'reviewers', label: 'Reviewers', icon: UserCheck },
    { id: 'venues', label: 'Venues', icon: MapPin },
    { id: 'reports', label: 'Reports', icon: FileCheck },
    { id: 'awards', label: 'Awards', icon: Award },
    { id: 'admin', label: 'Admin Panel', icon: Settings }
  ];

  const menuItems = userRole === 'admin' ? adminMenuItems : participantMenuItems;

  const handleNavigation = (pageId: string) => {
    setCurrentPage(pageId);
    setIsMobileOpen(false);
  };

  const handleRoleSwitch = (role: 'admin' | 'participant') => {
    setUserRole(role);
    setIsRoleDropdownOpen(false);
  };

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white border-b z-50">
        <div className="flex items-center justify-between px-4 h-16">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <span className="text-gray-900">AcademicConf</span>
          </div>
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="p-2 rounded-md text-gray-700 hover:bg-gray-100"
          >
            {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-white border-r border-gray-200 z-40 transition-transform duration-300 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 w-64`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="h-16 flex items-center px-6 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <span className="text-gray-900">AcademicConf</span>
            </div>
          </div>

          {/* User Role Selector */}
          <div className="px-4 py-4 border-b border-gray-200">
            <div className="relative">
              <button
                onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${
                  userRole === 'admin'
                    ? 'bg-purple-50 text-purple-700'
                    : 'bg-green-50 text-green-700'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${
                    userRole === 'admin' ? 'bg-purple-500' : 'bg-green-500'
                  }`} />
                  <span>{userRole === 'admin' ? 'Administrator' : 'Participant'}</span>
                </div>
                <ChevronDown className={`w-4 h-4 transition-transform ${
                  isRoleDropdownOpen ? 'rotate-180' : ''
                }`} />
              </button>

              {isRoleDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden z-10">
                  <button
                    onClick={() => handleRoleSwitch('participant')}
                    className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors flex items-center gap-2"
                  >
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span>Participant</span>
                  </button>
                  <button
                    onClick={() => handleRoleSwitch('admin')}
                    className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors flex items-center gap-2"
                  >
                    <div className="w-2 h-2 rounded-full bg-purple-500" />
                    <span>Administrator</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="flex-1 px-4 py-4 overflow-y-auto">
            <div className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavigation(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>

          {/* User Profile & Logout */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center gap-3 px-4 py-3 mb-2 bg-gray-50 rounded-lg">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white">JD</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-900 truncate">John Doe</p>
                <p className="text-xs text-gray-500 truncate">john@university.edu</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
    </>
  );
}
