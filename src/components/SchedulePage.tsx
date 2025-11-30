import { Calendar, Clock, MapPin, Users, Video, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface Session {
  id: number;
  title: string;
  time: string;
  duration: string;
  room: string;
  type: 'keynote' | 'panel' | 'presentation' | 'workshop';
  speakers: string[];
  attendees: number;
  virtual: boolean;
  track: string;
}

export function SchedulePage() {
  const [selectedDay, setSelectedDay] = useState('day1');

  const days = [
    { id: 'day1', label: 'Day 1 - March 15', date: '2025-03-15' },
    { id: 'day2', label: 'Day 2 - March 16', date: '2025-03-16' },
    { id: 'day3', label: 'Day 3 - March 17', date: '2025-03-17' }
  ];

  const sessions: Record<string, Session[]> = {
    day1: [
      {
        id: 1,
        title: 'Opening Keynote: The Future of AI in Academia',
        time: '09:00 AM',
        duration: '90 min',
        room: 'Main Auditorium',
        type: 'keynote',
        speakers: ['Dr. Sarah Chen', 'Prof. Michael Rodriguez'],
        attendees: 450,
        virtual: true,
        track: 'General'
      },
      {
        id: 2,
        title: 'Deep Learning Architectures',
        time: '11:00 AM',
        duration: '60 min',
        room: 'Hall A',
        type: 'presentation',
        speakers: ['Dr. John Smith', 'Dr. Emily Watson'],
        attendees: 120,
        virtual: true,
        track: 'AI & ML'
      },
      {
        id: 3,
        title: 'Natural Language Processing Workshop',
        time: '11:00 AM',
        duration: '120 min',
        room: 'Workshop Room 1',
        type: 'workshop',
        speakers: ['Prof. David Lee'],
        attendees: 45,
        virtual: false,
        track: 'AI & ML'
      },
      {
        id: 4,
        title: 'Lunch & Networking',
        time: '01:00 PM',
        duration: '60 min',
        room: 'Exhibition Hall',
        type: 'panel',
        speakers: [],
        attendees: 400,
        virtual: false,
        track: 'General'
      },
      {
        id: 5,
        title: 'Panel Discussion: Ethics in AI Research',
        time: '02:30 PM',
        duration: '90 min',
        room: 'Main Auditorium',
        type: 'panel',
        speakers: ['Dr. Anna Williams', 'Prof. Robert Chen', 'Dr. Lisa Johnson', 'Dr. Mark Thompson'],
        attendees: 280,
        virtual: true,
        track: 'Ethics'
      },
      {
        id: 6,
        title: 'Computer Vision Applications',
        time: '04:30 PM',
        duration: '60 min',
        room: 'Hall B',
        type: 'presentation',
        speakers: ['Dr. James Brown', 'Dr. Maria Garcia'],
        attendees: 95,
        virtual: true,
        track: 'AI & ML'
      }
    ],
    day2: [
      {
        id: 7,
        title: 'Keynote: Machine Learning in Healthcare',
        time: '09:00 AM',
        duration: '60 min',
        room: 'Main Auditorium',
        type: 'keynote',
        speakers: ['Dr. Jennifer Martinez'],
        attendees: 420,
        virtual: true,
        track: 'Healthcare'
      },
      {
        id: 8,
        title: 'Reinforcement Learning Techniques',
        time: '10:30 AM',
        duration: '60 min',
        room: 'Hall A',
        type: 'presentation',
        speakers: ['Dr. Kevin Park', 'Dr. Sophie Anderson'],
        attendees: 110,
        virtual: true,
        track: 'AI & ML'
      },
      {
        id: 9,
        title: 'Data Science Best Practices Workshop',
        time: '10:30 AM',
        duration: '120 min',
        room: 'Workshop Room 2',
        type: 'workshop',
        speakers: ['Prof. Amanda White'],
        attendees: 50,
        virtual: false,
        track: 'Data Science'
      },
      {
        id: 10,
        title: 'AI in Education',
        time: '01:30 PM',
        duration: '60 min',
        room: 'Hall C',
        type: 'presentation',
        speakers: ['Dr. Thomas Wilson', 'Dr. Rachel Green'],
        attendees: 85,
        virtual: true,
        track: 'Education'
      },
      {
        id: 11,
        title: 'Poster Session & Exhibition',
        time: '03:00 PM',
        duration: '120 min',
        room: 'Exhibition Hall',
        type: 'panel',
        speakers: [],
        attendees: 350,
        virtual: false,
        track: 'General'
      }
    ],
    day3: [
      {
        id: 12,
        title: 'Keynote: Future of Academic Research',
        time: '09:00 AM',
        duration: '60 min',
        room: 'Main Auditorium',
        type: 'keynote',
        speakers: ['Prof. Elizabeth Taylor'],
        attendees: 380,
        virtual: true,
        track: 'General'
      },
      {
        id: 13,
        title: 'Neural Networks for Time Series',
        time: '10:30 AM',
        duration: '60 min',
        room: 'Hall A',
        type: 'presentation',
        speakers: ['Dr. Christopher Lee', 'Dr. Michelle Kim'],
        attendees: 100,
        virtual: true,
        track: 'AI & ML'
      },
      {
        id: 14,
        title: 'Research Collaboration Strategies',
        time: '10:30 AM',
        duration: '90 min',
        room: 'Hall B',
        type: 'workshop',
        speakers: ['Prof. Daniel Martinez'],
        attendees: 65,
        virtual: false,
        track: 'Research'
      },
      {
        id: 15,
        title: 'Closing Panel: Next Year\'s Vision',
        time: '02:00 PM',
        duration: '90 min',
        room: 'Main Auditorium',
        type: 'panel',
        speakers: ['Conference Organizers'],
        attendees: 320,
        virtual: true,
        track: 'General'
      },
      {
        id: 16,
        title: 'Awards Ceremony & Closing Remarks',
        time: '04:00 PM',
        duration: '60 min',
        room: 'Main Auditorium',
        type: 'keynote',
        speakers: ['Conference Chair'],
        attendees: 450,
        virtual: true,
        track: 'General'
      }
    ]
  };

  const getTypeColor = (type: Session['type']) => {
    switch (type) {
      case 'keynote':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'panel':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'presentation':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'workshop':
        return 'bg-orange-100 text-orange-700 border-orange-200';
    }
  };

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-4">Conference Schedule</h1>
          <p className="text-gray-600">
            View detailed session schedules, speakers, and register for workshops and presentations.
          </p>
        </div>

        {/* Day Selector */}
        <div className="flex flex-wrap gap-3 mb-8">
          {days.map((day) => (
            <button
              key={day.id}
              onClick={() => setSelectedDay(day.id)}
              className={`px-6 py-3 rounded-lg transition-colors ${
                selectedDay === day.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {day.label}
            </button>
          ))}
        </div>

        {/* Session List */}
        <div className="space-y-4">
          {sessions[selectedDay].map((session) => (
            <div key={session.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                {/* Time & Type */}
                <div className="flex-shrink-0 lg:w-48">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-5 h-5 text-blue-600" />
                    <span className="text-blue-900">{session.time}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{session.duration}</p>
                  <span className={`inline-block px-3 py-1 rounded-full text-sm border ${getTypeColor(session.type)}`}>
                    {session.type.charAt(0).toUpperCase() + session.type.slice(1)}
                  </span>
                </div>

                {/* Session Details */}
                <div className="flex-1">
                  <h3 className="mb-3">{session.title}</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{session.room}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Users className="w-4 h-4" />
                      <span>{session.attendees} Registered</span>
                    </div>
                    {session.virtual && (
                      <div className="flex items-center gap-2 text-blue-600">
                        <Video className="w-4 h-4" />
                        <span>Virtual Available</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>Track: {session.track}</span>
                    </div>
                  </div>

                  {session.speakers.length > 0 && (
                    <div className="mb-4">
                      <p className="text-sm text-gray-600 mb-2">Speakers:</p>
                      <div className="flex flex-wrap gap-2">
                        {session.speakers.map((speaker, idx) => (
                          <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                            {speaker}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Action Button */}
                <div className="flex-shrink-0">
                  <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                    Register
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
          <h3 className="mb-4">Session Types</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 bg-purple-100 border border-purple-200 rounded"></span>
              <span className="text-sm text-gray-700">Keynote</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 bg-blue-100 border border-blue-200 rounded"></span>
              <span className="text-sm text-gray-700">Panel Discussion</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 bg-green-100 border border-green-200 rounded"></span>
              <span className="text-sm text-gray-700">Presentation</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 bg-orange-100 border border-orange-200 rounded"></span>
              <span className="text-sm text-gray-700">Workshop</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
