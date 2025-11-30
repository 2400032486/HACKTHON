import { Calendar, FileText, Users, Award, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function HomePage() {
  const features = [
    {
      icon: FileText,
      title: 'Paper Submissions',
      description: 'Submit and manage academic papers with ease. Track submission status and receive feedback.',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: Users,
      title: 'Peer Reviews',
      description: 'Coordinate comprehensive peer review processes with expert reviewers from around the world.',
      color: 'bg-green-100 text-green-600'
    },
    {
      icon: Calendar,
      title: 'Session Scheduling',
      description: 'Organize conference schedules, sessions, and presentations efficiently.',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      icon: Award,
      title: 'Attendee Registration',
      description: 'Streamline participant registration and manage conference attendees seamlessly.',
      color: 'bg-orange-100 text-orange-600'
    }
  ];

  const stats = [
    { value: '2,500+', label: 'Papers Submitted' },
    { value: '150+', label: 'Active Conferences' },
    { value: '5,000+', label: 'Registered Users' },
    { value: '98%', label: 'Satisfaction Rate' }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="mb-6">Academic Conference Management Platform</h1>
              <p className="mb-8 text-blue-100 text-xl">
                Design a system to manage academic conferences, including handling paper submissions, 
                peer reviews, scheduling sessions, and managing attendee registrations.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors flex items-center gap-2">
                  Get Started <ArrowRight className="w-5 h-5" />
                </button>
                <button className="border-2 border-white text-white px-6 py-3 rounded-lg hover:bg-white/10 transition-colors">
                  Learn More
                </button>
              </div>
            </div>
            <div className="hidden lg:block">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800"
                alt="Conference"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-blue-600 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Streamline Your Conference Management</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our platform provides all the tools you need to manage successful academic conferences 
              and improve participant experience.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center mb-4`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* User Types Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Built for Everyone</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-purple-50 p-8 rounded-lg border-2 border-purple-200">
              <h3 className="mb-4 text-purple-900">Admin Features</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>Manage conference schedules and timelines</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>Handle paper submissions and reviews</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>Coordinate peer review assignments</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>Monitor conference metrics and analytics</span>
                </li>
              </ul>
            </div>
            <div className="bg-green-50 p-8 rounded-lg border-2 border-green-200">
              <h3 className="mb-4 text-green-900">Participant Features</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">•</span>
                  <span>Submit papers and track submission status</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">•</span>
                  <span>Register for conferences and events</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">•</span>
                  <span>View conference schedules and sessions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">•</span>
                  <span>Receive review feedback and notifications</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
