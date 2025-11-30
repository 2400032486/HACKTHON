import { Settings, Users, Calendar, FileText, Bell, Database, Shield } from 'lucide-react';
import { useState } from 'react';

export function AdminPage() {
  const [activeTab, setActiveTab] = useState('overview');

  const adminTabs = [
    { id: 'overview', label: 'Overview', icon: Settings },
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'conferences', label: 'Conference Settings', icon: Calendar },
    { id: 'papers', label: 'Paper Management', icon: FileText },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield }
  ];

  const upcomingConferences = [
    { name: 'AI Conference 2025', date: 'March 15-17, 2025', papers: 145, status: 'Active' },
    { name: 'Climate Summit', date: 'April 20-22, 2025', papers: 98, status: 'Registration Open' },
    { name: 'Medical Tech Symposium', date: 'May 5-7, 2025', papers: 167, status: 'Submissions Open' }
  ];

  const recentUsers = [
    { name: 'Dr. John Smith', email: 'john.smith@university.edu', role: 'Reviewer', joined: '2024-11-28' },
    { name: 'Prof. Sarah Johnson', email: 'sarah.j@institute.edu', role: 'Author', joined: '2024-11-27' },
    { name: 'Dr. Michael Chen', email: 'm.chen@research.org', role: 'Reviewer', joined: '2024-11-26' },
    { name: 'Emily Williams', email: 'e.williams@college.edu', role: 'Participant', joined: '2024-11-25' }
  ];

  const pendingActions = [
    { action: 'Assign reviewers to 12 new papers', priority: 'High', category: 'Reviews' },
    { action: 'Approve 5 conference proposals', priority: 'Medium', category: 'Conferences' },
    { action: 'Review 8 user role requests', priority: 'Medium', category: 'Users' },
    { action: 'Update conference schedules', priority: 'Low', category: 'Scheduling' }
  ];

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-4">Admin Control Panel</h1>
          <p className="text-gray-600">
            Manage conference schedules, handle paper submissions, and coordinate peer reviews.
          </p>
        </div>

        {/* Admin Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="flex overflow-x-auto border-b">
            {adminTabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? 'border-b-2 border-blue-600 text-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Overview Content */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Pending Actions */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="mb-4">Pending Actions</h2>
              <div className="space-y-3">
                {pendingActions.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className={`w-2 h-2 rounded-full ${
                        item.priority === 'High' ? 'bg-red-500' :
                        item.priority === 'Medium' ? 'bg-yellow-500' :
                        'bg-green-500'
                      }`} />
                      <div>
                        <p className="text-gray-900">{item.action}</p>
                        <p className="text-sm text-gray-600">{item.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        item.priority === 'High' ? 'bg-red-100 text-red-700' :
                        item.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {item.priority}
                      </span>
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        Review
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Conferences */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="mb-4">Upcoming Conferences</h2>
              <div className="space-y-4">
                {upcomingConferences.map((conf, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <h3 className="mb-1">{conf.name}</h3>
                      <p className="text-gray-600">{conf.date}</p>
                      <p className="text-sm text-gray-500">{conf.papers} papers submitted</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                        {conf.status}
                      </span>
                      <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                        Manage
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Users */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="mb-4">Recent User Registrations</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 text-gray-700">Name</th>
                      <th className="text-left py-3 px-4 text-gray-700">Email</th>
                      <th className="text-left py-3 px-4 text-gray-700">Role</th>
                      <th className="text-left py-3 px-4 text-gray-700">Joined</th>
                      <th className="text-left py-3 px-4 text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentUsers.map((user, index) => (
                      <tr key={index} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4">{user.name}</td>
                        <td className="py-3 px-4 text-gray-600">{user.email}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm">
                            {user.role}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-gray-600">{user.joined}</td>
                        <td className="py-3 px-4">
                          <button className="text-blue-600 hover:text-blue-700">Edit</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* System Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-lg">
                <Database className="w-8 h-8 mb-3" />
                <div className="mb-2">Database Status</div>
                <p className="text-blue-100">All systems operational</p>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-lg">
                <Shield className="w-8 h-8 mb-3" />
                <div className="mb-2">Security</div>
                <p className="text-green-100">No issues detected</p>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-lg">
                <Bell className="w-8 h-8 mb-3" />
                <div className="mb-2">Notifications</div>
                <p className="text-purple-100">24 pending alerts</p>
              </div>
            </div>
          </div>
        )}

        {/* Other tabs would show different content */}
        {activeTab !== 'overview' && (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <h2 className="mb-4">{adminTabs.find(tab => tab.id === activeTab)?.label}</h2>
            <p className="text-gray-600">
              This section would contain detailed management tools for {activeTab}.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
