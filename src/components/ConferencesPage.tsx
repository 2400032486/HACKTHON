import { Calendar, MapPin, Users, Clock, Star } from 'lucide-react';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Conference {
  id: number;
  title: string;
  date: string;
  location: string;
  attendees: number;
  deadline: string;
  status: 'upcoming' | 'ongoing' | 'past';
  category: string;
  image: string;
  rating: number;
}

export function ConferencesPage() {
  const conferences: Conference[] = [
    {
      id: 1,
      title: 'International Conference on Artificial Intelligence',
      date: 'March 15-17, 2025',
      location: 'San Francisco, CA',
      attendees: 450,
      deadline: 'Feb 15, 2025',
      status: 'upcoming',
      category: 'Computer Science',
      image: 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=400',
      rating: 4.8
    },
    {
      id: 2,
      title: 'Global Summit on Climate Change Research',
      date: 'April 20-22, 2025',
      location: 'Geneva, Switzerland',
      attendees: 380,
      deadline: 'March 10, 2025',
      status: 'upcoming',
      category: 'Environmental Science',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400',
      rating: 4.9
    },
    {
      id: 3,
      title: 'Advances in Medical Technology Symposium',
      date: 'May 5-7, 2025',
      location: 'Boston, MA',
      attendees: 520,
      deadline: 'March 25, 2025',
      status: 'upcoming',
      category: 'Medicine',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400',
      rating: 4.7
    },
    {
      id: 4,
      title: 'International Economics and Finance Forum',
      date: 'June 10-12, 2025',
      location: 'London, UK',
      attendees: 410,
      deadline: 'April 30, 2025',
      status: 'upcoming',
      category: 'Economics',
      image: 'https://images.unsplash.com/photo-1591696331111-ef9586a5b17a?w=400',
      rating: 4.6
    },
    {
      id: 5,
      title: 'Quantum Computing Workshop',
      date: 'July 8-10, 2025',
      location: 'Tokyo, Japan',
      attendees: 290,
      deadline: 'May 20, 2025',
      status: 'upcoming',
      category: 'Physics',
      image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400',
      rating: 4.9
    },
    {
      id: 6,
      title: 'Educational Technology Conference',
      date: 'August 15-17, 2025',
      location: 'Singapore',
      attendees: 365,
      deadline: 'June 30, 2025',
      status: 'upcoming',
      category: 'Education',
      image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400',
      rating: 4.5
    }
  ];

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const categories = ['all', 'Computer Science', 'Environmental Science', 'Medicine', 'Economics', 'Physics', 'Education'];

  const filteredConferences = selectedCategory === 'all' 
    ? conferences 
    : conferences.filter(conf => conf.category === selectedCategory);

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-4">Browse Conferences</h1>
          <p className="text-gray-600">
            Discover upcoming academic conferences and submit your research papers.
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedCategory === category
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* Conferences Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredConferences.map((conference) => (
            <div key={conference.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback 
                  src={conference.image}
                  alt={conference.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
                  {conference.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="mb-3">{conference.title}</h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>{conference.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{conference.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Users className="w-4 h-4" />
                    <span>{conference.attendees} Attendees</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>Deadline: {conference.deadline}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span>{conference.rating} Rating</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                    Register
                  </button>
                  <button className="flex-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                    Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
