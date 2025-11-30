import { TrendingUp, Users, FileText, Calendar, Award, Clock, CheckCircle, BarChart3 } from 'lucide-react';
import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

export function DashboardPage() {
  const [selectedMetric, setSelectedMetric] = useState<string | null>(null);

  // Clickable Metrics
  const metrics = [
    {
      id: 'submissions',
      title: 'Total Submissions',
      value: '2,547',
      change: '+12.5%',
      trend: 'up',
      icon: FileText,
      color: 'bg-blue-100 text-blue-600',
      description: 'Papers submitted across all conferences'
    },
    {
      id: 'conferences',
      title: 'Active Conferences',
      value: '156',
      change: '+8.3%',
      trend: 'up',
      icon: Calendar,
      color: 'bg-purple-100 text-purple-600',
      description: 'Currently running or upcoming conferences'
    },
    {
      id: 'participants',
      title: 'Registered Users',
      value: '5,432',
      change: '+15.2%',
      trend: 'up',
      icon: Users,
      color: 'bg-green-100 text-green-600',
      description: 'Total platform users including authors and reviewers'
    },
    {
      id: 'reviews',
      title: 'Reviews Completed',
      value: '4,891',
      change: '+9.7%',
      trend: 'up',
      icon: CheckCircle,
      color: 'bg-orange-100 text-orange-600',
      description: 'Peer reviews completed this month'
    },
    {
      id: 'acceptance',
      title: 'Acceptance Rate',
      value: '68%',
      change: '+2.1%',
      trend: 'up',
      icon: Award,
      color: 'bg-yellow-100 text-yellow-600',
      description: 'Average acceptance rate across conferences'
    },
    {
      id: 'pending',
      title: 'Pending Reviews',
      value: '342',
      change: '-5.4%',
      trend: 'down',
      icon: Clock,
      color: 'bg-red-100 text-red-600',
      description: 'Papers awaiting peer review assignment'
    }
  ];

  // Submissions by Month
  const submissionData = [
    { month: 'Jan', submissions: 180, reviews: 165 },
    { month: 'Feb', submissions: 220, reviews: 195 },
    { month: 'Mar', submissions: 195, reviews: 210 },
    { month: 'Apr', submissions: 240, reviews: 225 },
    { month: 'May', submissions: 280, reviews: 260 },
    { month: 'Jun', submissions: 310, reviews: 285 },
    { month: 'Jul', submissions: 265, reviews: 290 },
    { month: 'Aug', submissions: 290, reviews: 275 },
    { month: 'Sep', submissions: 320, reviews: 305 },
    { month: 'Oct', submissions: 345, reviews: 330 },
    { month: 'Nov', submissions: 380, reviews: 355 }
  ];

  // Conference by Category
  const categoryData = [
    { name: 'Computer Science', value: 45 },
    { name: 'Medicine', value: 28 },
    { name: 'Environmental Science', value: 22 },
    { name: 'Physics', value: 18 },
    { name: 'Economics', value: 15 },
    { name: 'Education', value: 12 },
    { name: 'Other', value: 16 }
  ];

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#6B7280'];

  // Review Status Distribution
  const reviewStatusData = [
    { status: 'Approved', count: 1654 },
    { status: 'Pending', count: 342 },
    { status: 'Revision', count: 428 },
    { status: 'Rejected', count: 123 }
  ];

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-4">Analytics Dashboard</h1>
          <p className="text-gray-600">
            Track key metrics and performance indicators for your conference management platform.
          </p>
        </div>

        {/* Clickable Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            const isSelected = selectedMetric === metric.id;
            
            return (
              <div
                key={metric.id}
                onClick={() => setSelectedMetric(isSelected ? null : metric.id)}
                className={`bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-all cursor-pointer ${
                  isSelected ? 'ring-2 ring-blue-500' : ''
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 ${metric.color} rounded-lg flex items-center justify-center`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className={`flex items-center gap-1 text-sm ${
                    metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <TrendingUp className={`w-4 h-4 ${metric.trend === 'down' ? 'rotate-180' : ''}`} />
                    <span>{metric.change}</span>
                  </div>
                </div>
                <h3 className="text-gray-600 mb-1">{metric.title}</h3>
                <div className="mb-2">{metric.value}</div>
                {isSelected && (
                  <p className="text-sm text-gray-600 mt-3 pt-3 border-t">
                    {metric.description}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Submissions & Reviews Over Time */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 className="w-5 h-5 text-gray-700" />
              <h2>Submissions & Reviews Trend</h2>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={submissionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="submissions" stroke="#3B82F6" strokeWidth={2} />
                <Line type="monotone" dataKey="reviews" stroke="#10B981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Conferences by Category */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <Calendar className="w-5 h-5 text-gray-700" />
              <h2>Conferences by Category</h2>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => entry.name}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Review Status Distribution */}
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <CheckCircle className="w-5 h-5 text-gray-700" />
            <h2>Review Status Distribution</h2>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={reviewStatusData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="status" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-lg shadow-sm mt-6">
          <h2 className="mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {[
              { action: 'New paper submitted', conference: 'AI Conference 2025', time: '5 minutes ago', type: 'submission' },
              { action: 'Review completed', conference: 'Climate Summit', time: '15 minutes ago', type: 'review' },
              { action: 'User registered', conference: 'Medical Tech Symposium', time: '32 minutes ago', type: 'registration' },
              { action: 'Paper approved', conference: 'Economics Forum', time: '1 hour ago', type: 'approval' },
              { action: 'Conference created', conference: 'Quantum Computing Workshop', time: '2 hours ago', type: 'conference' }
            ].map((activity, index) => (
              <div key={index} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  activity.type === 'submission' ? 'bg-blue-100' :
                  activity.type === 'review' ? 'bg-green-100' :
                  activity.type === 'registration' ? 'bg-purple-100' :
                  activity.type === 'approval' ? 'bg-yellow-100' :
                  'bg-gray-100'
                }`}>
                  {activity.type === 'submission' && <FileText className="w-5 h-5 text-blue-600" />}
                  {activity.type === 'review' && <CheckCircle className="w-5 h-5 text-green-600" />}
                  {activity.type === 'registration' && <Users className="w-5 h-5 text-purple-600" />}
                  {activity.type === 'approval' && <Award className="w-5 h-5 text-yellow-600" />}
                  {activity.type === 'conference' && <Calendar className="w-5 h-5 text-gray-600" />}
                </div>
                <div className="flex-1">
                  <p className="text-gray-900">{activity.action}</p>
                  <p className="text-gray-600">{activity.conference}</p>
                </div>
                <span className="text-sm text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
