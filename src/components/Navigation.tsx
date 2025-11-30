import { Menu, X, Users } from 'lucide-react';
import { useState } from 'react';

interface NavigationProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  userRole: 'admin' | 'participant';
  setUserRole: (role: 'admin' | 'participant') => void;
}

export function Navigation({ currentPage, setCurrentPage, userRole, setUserRole }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'conferences', label: 'Conferences' },
    { id: 'submit', label: 'Submit Paper' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'dashboard', label: 'Metrics' },
    ...(userRole === 'admin' ? [{ id: 'admin', label: 'Admin Panel' }] : [])
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <button 
              onClick={() => setCurrentPage('home')}
              className="flex items-center space-x-2"
            >
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <span className="text-gray-900">AcademicConf</span>
            </button>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`px-4 py-2 rounded-md transition-colors ${
                  currentPage === item.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Role Toggle */}
          <div className="hidden md:flex items-center space-x-3">
            <span className="text-sm text-gray-600">Role:</span>
            <button
              onClick={() => setUserRole(userRole === 'admin' ? 'participant' : 'admin')}
              className={`px-4 py-2 rounded-md transition-colors ${
                userRole === 'admin'
                  ? 'bg-purple-600 text-white'
                  : 'bg-green-600 text-white'
              }`}
            >
              {userRole === 'admin' ? 'Admin' : 'Participant'}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-2 rounded-md transition-colors ${
                  currentPage === item.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="mt-4 px-4">
              <button
                onClick={() => setUserRole(userRole === 'admin' ? 'participant' : 'admin')}
                className={`w-full px-4 py-2 rounded-md transition-colors ${
                  userRole === 'admin'
                    ? 'bg-purple-600 text-white'
                    : 'bg-green-600 text-white'
                }`}
              >
                Switch to {userRole === 'admin' ? 'Participant' : 'Admin'}
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
