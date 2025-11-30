import { Search, Filter, UserPlus, Mail, Building, MapPin, Award, Download } from 'lucide-react';
import { useState } from 'react';

interface Attendee {
  id: number;
  name: string;
  email: string;
  institution: string;
  country: string;
  role: 'author' | 'reviewer' | 'participant' | 'speaker' | 'organizer';
  registrationDate: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  papersSubmitted: number;
  sessionsRegistered: number;
}

export function AttendeesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRole, setFilterRole] = useState<string>('all');

  const attendees: Attendee[] = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      email: 'sarah.johnson@mit.edu',
      institution: 'MIT',
      country: 'USA',
      role: 'author',
      registrationDate: '2024-11-10',
      status: 'confirmed',
      papersSubmitted: 2,
      sessionsRegistered: 8
    },
    {
      id: 2,
      name: 'Prof. Michael Chen',
      email: 'm.chen@stanford.edu',
      institution: 'Stanford University',
      country: 'USA',
      role: 'speaker',
      registrationDate: '2024-11-05',
      status: 'confirmed',
      papersSubmitted: 1,
      sessionsRegistered: 12
    },
    {
      id: 3,
      name: 'Dr. Emma Williams',
      email: 'e.williams@oxford.ac.uk',
      institution: 'Oxford University',
      country: 'UK',
      role: 'reviewer',
      registrationDate: '2024-11-12',
      status: 'confirmed',
      papersSubmitted: 0,
      sessionsRegistered: 6
    },
    {
      id: 4,
      name: 'Prof. David Lee',
      email: 'd.lee@berkeley.edu',
      institution: 'UC Berkeley',
      country: 'USA',
      role: 'author',
      registrationDate: '2024-11-15',
      status: 'confirmed',
      papersSubmitted: 3,
      sessionsRegistered: 10
    },
    {
      id: 5,
      name: 'Dr. Anna Schmidt',
      email: 'a.schmidt@tum.de',
      institution: 'Technical University Munich',
      country: 'Germany',
      role: 'participant',
      registrationDate: '2024-11-18',
      status: 'confirmed',
      papersSubmitted: 0,
      sessionsRegistered: 5
    },
    {
      id: 6,
      name: 'Prof. Raj Kumar',
      email: 'raj.kumar@iit.ac.in',
      institution: 'IIT Delhi',
      country: 'India',
      role: 'author',
      registrationDate: '2024-11-20',
      status: 'confirmed',
      papersSubmitted: 2,
      sessionsRegistered: 7
    },
    {
      id: 7,
      name: 'Dr. Maria Garcia',
      email: 'm.garcia@usp.br',
      institution: 'University of São Paulo',
      country: 'Brazil',
      role: 'reviewer',
      registrationDate: '2024-11-22',
      status: 'pending',
      papersSubmitted: 0,
      sessionsRegistered: 4
    },
    {
      id: 8,
      name: 'Prof. John Wilson',
      email: 'j.wilson@toronto.ca',
      institution: 'University of Toronto',
      country: 'Canada',
      role: 'speaker',
      registrationDate: '2024-11-08',
      status: 'confirmed',
      papersSubmitted: 1,
      sessionsRegistered: 9
    },
    {
      id: 9,
      name: 'Dr. Sophie Martin',
      email: 's.martin@sorbonne.fr',
      institution: 'Sorbonne University',
      country: 'France',
      role: 'author',
      registrationDate: '2024-11-25',
      status: 'confirmed',
      papersSubmitted: 1,
      sessionsRegistered: 6
    },
    {
      id: 10,
      name: 'Dr. Yuki Tanaka',
      email: 'y.tanaka@tokyo.ac.jp',
      institution: 'University of Tokyo',
      country: 'Japan',
      role: 'participant',
      registrationDate: '2024-11-28',
      status: 'pending',
      papersSubmitted: 0,
      sessionsRegistered: 3
    }
  ];

  const getRoleBadge = (role: Attendee['role']) => {
    const configs = {
      author: 'bg-blue-100 text-blue-700',
      reviewer: 'bg-purple-100 text-purple-700',
      participant: 'bg-gray-100 text-gray-700',
      speaker: 'bg-green-100 text-green-700',
      organizer: 'bg-orange-100 text-orange-700'
    };
    return configs[role];
  };

  const getStatusBadge = (status: Attendee['status']) => {
    const configs = {
      confirmed: 'bg-green-100 text-green-700',
      pending: 'bg-yellow-100 text-yellow-700',
      cancelled: 'bg-red-100 text-red-700'
    };
    return configs[status];
  };

  const filteredAttendees = attendees.filter(attendee => {
    const matchesSearch = attendee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         attendee.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         attendee.institution.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = filterRole === 'all' || attendee.role === filterRole;
    return matchesSearch && matchesRole;
  });

  const stats = {
    total: attendees.length,
    confirmed: attendees.filter(a => a.status === 'confirmed').length,
    authors: attendees.filter(a => a.role === 'author').length,
    speakers: attendees.filter(a => a.role === 'speaker').length
  };

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-4">Conference Attendees</h1>
          <p className="text-gray-600">
            Manage attendee registrations and view participant information.
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Total Attendees</p>
                <div className="text-blue-600">{stats.total}</div>
              </div>
              <UserPlus className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Confirmed</p>
                <div className="text-green-600">{stats.confirmed}</div>
              </div>
              <Award className="w-8 h-8 text-green-600" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Authors</p>
                <div className="text-purple-600">{stats.authors}</div>
              </div>
              <Building className="w-8 h-8 text-purple-600" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Speakers</p>
                <div className="text-orange-600">{stats.speakers}</div>
              </div>
              <Award className="w-8 h-8 text-orange-600" />
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, email, or institution..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Roles</option>
                <option value="author">Authors</option>
                <option value="reviewer">Reviewers</option>
                <option value="speaker">Speakers</option>
                <option value="participant">Participants</option>
              </select>
              <button className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                <Download className="w-5 h-5" />
                Export
              </button>
            </div>
          </div>
        </div>

        {/* Attendees Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left py-4 px-6 text-gray-700">Name</th>
                  <th className="text-left py-4 px-6 text-gray-700">Institution</th>
                  <th className="text-left py-4 px-6 text-gray-700">Location</th>
                  <th className="text-left py-4 px-6 text-gray-700">Role</th>
                  <th className="text-left py-4 px-6 text-gray-700">Status</th>
                  <th className="text-left py-4 px-6 text-gray-700">Papers</th>
                  <th className="text-left py-4 px-6 text-gray-700">Sessions</th>
                  <th className="text-left py-4 px-6 text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredAttendees.map((attendee) => (
                  <tr key={attendee.id} className="hover:bg-gray-50">
                    <td className="py-4 px-6">
                      <div>
                        <p className="text-gray-900">{attendee.name}</p>
                        <p className="text-sm text-gray-500">{attendee.email}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <Building className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-700">{attendee.institution}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-700">{attendee.country}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-full text-sm ${getRoleBadge(attendee.role)}`}>
                        {attendee.role.charAt(0).toUpperCase() + attendee.role.slice(1)}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-full text-sm ${getStatusBadge(attendee.status)}`}>
                        {attendee.status.charAt(0).toUpperCase() + attendee.status.slice(1)}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className="text-gray-700">{attendee.papersSubmitted}</span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className="text-gray-700">{attendee.sessionsRegistered}</span>
                    </td>
                    <td className="py-4 px-6">
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Mail className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
