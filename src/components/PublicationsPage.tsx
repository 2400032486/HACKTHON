import { BookOpen, Download, Eye, Star, Calendar, Users, Tag, ExternalLink } from 'lucide-react';
import { useState } from 'react';

interface Publication {
  id: number;
  title: string;
  authors: string[];
  abstract: string;
  conference: string;
  publishedDate: string;
  category: string;
  downloads: number;
  views: number;
  citations: number;
  rating: number;
  doi: string;
  keywords: string[];
  status: 'published' | 'in-press' | 'accepted';
}

export function PublicationsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  const publications: Publication[] = [
    {
      id: 1,
      title: 'Deep Learning Approaches for Natural Language Understanding',
      authors: ['Dr. Sarah Johnson', 'Dr. Michael Chen', 'Prof. David Lee'],
      abstract: 'This paper presents novel deep learning architectures for improving natural language understanding tasks. We introduce a new attention mechanism that significantly improves performance on benchmark datasets.',
      conference: 'International Conference on Artificial Intelligence 2025',
      publishedDate: '2025-03-15',
      category: 'Computer Science',
      downloads: 1245,
      views: 3890,
      citations: 23,
      rating: 4.8,
      doi: '10.1234/ai.2025.001',
      keywords: ['Deep Learning', 'NLP', 'Attention Mechanism', 'Neural Networks'],
      status: 'published'
    },
    {
      id: 2,
      title: 'Climate Change Impact Assessment Using Machine Learning',
      authors: ['Prof. Emma Williams', 'Dr. Robert Anderson'],
      abstract: 'We present a comprehensive study on using machine learning techniques to assess and predict climate change impacts on marine ecosystems. Our model achieves 92% accuracy in predictions.',
      conference: 'Global Summit on Climate Change Research 2025',
      publishedDate: '2025-04-20',
      category: 'Environmental Science',
      downloads: 892,
      views: 2567,
      citations: 18,
      rating: 4.6,
      doi: '10.1234/climate.2025.002',
      keywords: ['Climate Change', 'Machine Learning', 'Marine Ecosystems', 'Prediction'],
      status: 'published'
    },
    {
      id: 3,
      title: 'Telemedicine Technologies for Rural Healthcare',
      authors: ['Dr. Jennifer Martinez', 'Dr. Thomas Wilson', 'Dr. Lisa Brown'],
      abstract: 'This research explores innovative telemedicine technologies designed to improve healthcare access in rural areas. We present case studies demonstrating significant improvements in patient outcomes.',
      conference: 'Advances in Medical Technology Symposium 2025',
      publishedDate: '2025-05-07',
      category: 'Medicine',
      downloads: 1567,
      views: 4123,
      citations: 31,
      rating: 4.9,
      doi: '10.1234/medtech.2025.003',
      keywords: ['Telemedicine', 'Healthcare', 'Rural Medicine', 'Patient Care'],
      status: 'published'
    },
    {
      id: 4,
      title: 'Blockchain Applications in Financial Services',
      authors: ['Dr. Kevin Park', 'Prof. Amanda White'],
      abstract: 'An in-depth analysis of blockchain technology applications in modern financial services. We propose a new framework for secure and efficient transaction processing.',
      conference: 'International Economics and Finance Forum 2025',
      publishedDate: '2025-06-12',
      category: 'Economics',
      downloads: 743,
      views: 1989,
      citations: 12,
      rating: 4.5,
      doi: '10.1234/econ.2025.004',
      keywords: ['Blockchain', 'Finance', 'Security', 'Transactions'],
      status: 'accepted'
    },
    {
      id: 5,
      title: 'Quantum Algorithms for Optimization Problems',
      authors: ['Prof. Christopher Lee', 'Dr. Michelle Kim', 'Dr. James Brown'],
      abstract: 'We introduce new quantum algorithms designed to solve complex optimization problems more efficiently than classical approaches. Experimental results show significant speedup.',
      conference: 'Quantum Computing Workshop 2025',
      publishedDate: '2025-07-10',
      category: 'Physics',
      downloads: 1089,
      views: 3245,
      citations: 27,
      rating: 4.7,
      doi: '10.1234/quantum.2025.005',
      keywords: ['Quantum Computing', 'Algorithms', 'Optimization', 'Computational Efficiency'],
      status: 'in-press'
    },
    {
      id: 6,
      title: 'AI-Powered Educational Tools for Personalized Learning',
      authors: ['Dr. Rachel Green', 'Prof. Daniel Martinez'],
      abstract: 'This paper presents AI-powered educational tools that adapt to individual learning styles and pace. Pilot studies show 40% improvement in student engagement and retention.',
      conference: 'Educational Technology Conference 2025',
      publishedDate: '2025-08-17',
      category: 'Education',
      downloads: 956,
      views: 2678,
      citations: 15,
      rating: 4.6,
      doi: '10.1234/edtech.2025.006',
      keywords: ['AI', 'Education', 'Personalized Learning', 'Student Engagement'],
      status: 'accepted'
    }
  ];

  const categories = ['all', 'Computer Science', 'Environmental Science', 'Medicine', 'Economics', 'Physics', 'Education'];

  const filteredPublications = selectedCategory === 'all'
    ? publications
    : publications.filter(pub => pub.category === selectedCategory);

  const sortedPublications = [...filteredPublications].sort((a, b) => {
    switch (sortBy) {
      case 'recent':
        return new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime();
      case 'popular':
        return b.downloads - a.downloads;
      case 'citations':
        return b.citations - a.citations;
      case 'rating':
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  const getStatusBadge = (status: Publication['status']) => {
    const configs = {
      published: 'bg-green-100 text-green-700',
      'in-press': 'bg-blue-100 text-blue-700',
      accepted: 'bg-yellow-100 text-yellow-700'
    };
    return configs[status];
  };

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-4">Published Research Papers</h1>
          <p className="text-gray-600">
            Browse accepted and published papers from conferences across various disciplines.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Total Papers</p>
                <div className="text-blue-600">{publications.length}</div>
              </div>
              <BookOpen className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Total Downloads</p>
                <div className="text-green-600">{publications.reduce((sum, p) => sum + p.downloads, 0).toLocaleString()}</div>
              </div>
              <Download className="w-8 h-8 text-green-600" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Total Views</p>
                <div className="text-purple-600">{publications.reduce((sum, p) => sum + p.views, 0).toLocaleString()}</div>
              </div>
              <Eye className="w-8 h-8 text-purple-600" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Total Citations</p>
                <div className="text-orange-600">{publications.reduce((sum, p) => sum + p.citations, 0)}</div>
              </div>
              <Star className="w-8 h-8 text-orange-600" />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="flex-1">
              <p className="text-sm text-gray-600 mb-2">Category</p>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      selectedCategory === category
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-2">Sort By</p>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="recent">Most Recent</option>
                <option value="popular">Most Downloaded</option>
                <option value="citations">Most Cited</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Publications List */}
        <div className="space-y-6">
          {sortedPublications.map((publication) => (
            <div key={publication.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3>{publication.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-sm ${getStatusBadge(publication.status)}`}>
                      {publication.status.charAt(0).toUpperCase() + publication.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3">
                    {publication.authors.join(', ')}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star className="w-5 h-5 fill-yellow-500" />
                  <span className="text-gray-900">{publication.rating}</span>
                </div>
              </div>

              <p className="text-gray-700 mb-4 line-clamp-2">{publication.abstract}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {publication.keywords.map((keyword, idx) => (
                  <span key={idx} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    {keyword}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(publication.publishedDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  <span>{publication.downloads.toLocaleString()} downloads</span>
                </div>
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  <span>{publication.views.toLocaleString()} views</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span>{publication.citations} citations</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t">
                <div className="text-sm text-gray-600">
                  DOI: <span className="text-blue-600">{publication.doi}</span>
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    View
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <ExternalLink className="w-4 h-4" />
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
