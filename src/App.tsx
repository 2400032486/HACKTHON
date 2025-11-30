import { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { Sidebar } from './components/Sidebar';
import { HomePage } from './components/HomePage';
import { ConferencesPage } from './components/ConferencesPage';
import { SubmitPaperPage } from './components/SubmitPaperPage';
import { ReviewsPage } from './components/ReviewsPage';
import { DashboardPage } from './components/DashboardPage';
import { AdminPage } from './components/AdminPage';
import { SchedulePage } from './components/SchedulePage';
import { AttendeesPage } from './components/AttendeesPage';
import { PublicationsPage } from './components/PublicationsPage';
import { NotificationsPage } from './components/NotificationsPage';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [userRole, setUserRole] = useState<'admin' | 'participant'>('participant');

  const handleLogin = (role: 'admin' | 'participant') => {
    setUserRole(role);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('home');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'conferences':
        return <ConferencesPage />;
      case 'submit':
        return <SubmitPaperPage />;
      case 'reviews':
        return <ReviewsPage userRole={userRole} />;
      case 'schedule':
        return <SchedulePage />;
      case 'attendees':
        return <AttendeesPage />;
      case 'publications':
        return <PublicationsPage />;
      case 'notifications':
        return <NotificationsPage />;
      case 'dashboard':
        return <DashboardPage />;
      case 'admin':
        return <AdminPage />;
      case 'reviewers':
        return <AdminPage />;
      case 'venues':
        return <AdminPage />;
      case 'reports':
        return <AdminPage />;
      case 'awards':
        return <AdminPage />;
      default:
        return <HomePage />;
    }
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage}
        userRole={userRole}
        setUserRole={setUserRole}
        onLogout={handleLogout}
      />
      
      {/* Main Content Area */}
      <div className="lg:pl-64 pt-16 lg:pt-0">
        <main className="min-h-screen">
          {renderPage()}
        </main>
        <footer className="bg-gray-900 text-white py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="mb-4">Academic Conference Platform</h3>
                <p className="text-gray-400">Streamlining conference management and improving participant experience.</p>
              </div>
              <div>
                <h3 className="mb-4">Quick Links</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><button onClick={() => setCurrentPage('conferences')} className="hover:text-white">Browse Conferences</button></li>
                  <li><button onClick={() => setCurrentPage('submit')} className="hover:text-white">Submit Paper</button></li>
                  <li><button onClick={() => setCurrentPage('reviews')} className="hover:text-white">Review Portal</button></li>
                </ul>
              </div>
              <div>
                <h3 className="mb-4">Contact</h3>
                <p className="text-gray-400">contact@academicconf.edu</p>
                <p className="text-gray-400">+1 (555) 123-4567</p>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
              <p>&copy; 2025 Academic Conference Management Platform. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
