import { FileText, CheckCircle, Clock, XCircle, Star, MessageSquare } from 'lucide-react';
import { useState } from 'react';

interface ReviewsPageProps {
  userRole: 'admin' | 'participant';
}

interface Review {
  id: number;
  paperTitle: string;
  authors: string;
  submittedDate: string;
  status: 'pending' | 'approved' | 'rejected' | 'revision';
  reviewers: number;
  rating: number;
  comments: number;
}

export function ReviewsPage({ userRole }: ReviewsPageProps) {
  const [selectedReview, setSelectedReview] = useState<number | null>(null);

  const reviews: Review[] = [
    {
      id: 1,
      paperTitle: 'Deep Learning Approaches for Natural Language Processing',
      authors: 'John Doe, Jane Smith',
      submittedDate: '2024-11-15',
      status: 'approved',
      reviewers: 3,
      rating: 4.5,
      comments: 12
    },
    {
      id: 2,
      paperTitle: 'Climate Change Impact on Marine Ecosystems',
      authors: 'Dr. Robert Johnson',
      submittedDate: '2024-11-20',
      status: 'pending',
      reviewers: 2,
      rating: 0,
      comments: 5
    },
    {
      id: 3,
      paperTitle: 'Innovations in Telemedicine Technologies',
      authors: 'Sarah Williams, Michael Brown',
      submittedDate: '2024-11-22',
      status: 'revision',
      reviewers: 3,
      rating: 3.8,
      comments: 8
    },
    {
      id: 4,
      paperTitle: 'Blockchain Applications in Financial Services',
      authors: 'Emily Davis',
      submittedDate: '2024-11-25',
      status: 'pending',
      reviewers: 1,
      rating: 0,
      comments: 3
    },
    {
      id: 5,
      paperTitle: 'Quantum Algorithms for Optimization Problems',
      authors: 'Prof. David Lee, Dr. Anna Chen',
      submittedDate: '2024-11-28',
      status: 'approved',
      reviewers: 3,
      rating: 4.8,
      comments: 15
    }
  ];

  const getStatusConfig = (status: Review['status']) => {
    switch (status) {
      case 'approved':
        return { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100', label: 'Approved' };
      case 'pending':
        return { icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-100', label: 'Pending Review' };
      case 'revision':
        return { icon: MessageSquare, color: 'text-blue-600', bg: 'bg-blue-100', label: 'Needs Revision' };
      case 'rejected':
        return { icon: XCircle, color: 'text-red-600', bg: 'bg-red-100', label: 'Rejected' };
    }
  };

  const statusCounts = {
    pending: reviews.filter(r => r.status === 'pending').length,
    approved: reviews.filter(r => r.status === 'approved').length,
    revision: reviews.filter(r => r.status === 'revision').length,
    rejected: reviews.filter(r => r.status === 'rejected').length
  };

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-4">
            {userRole === 'admin' ? 'Review Management' : 'My Submissions'}
          </h1>
          <p className="text-gray-600">
            {userRole === 'admin' 
              ? 'Manage and coordinate peer reviews for submitted papers.'
              : 'Track the status of your submitted papers and review feedback.'}
          </p>
        </div>

        {/* Status Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <Clock className="w-8 h-8 text-yellow-600" />
              <div>
                <div className="text-yellow-900">{statusCounts.pending}</div>
                <div className="text-sm text-yellow-700">Pending</div>
              </div>
            </div>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-8 h-8 text-green-600" />
              <div>
                <div className="text-green-900">{statusCounts.approved}</div>
                <div className="text-sm text-green-700">Approved</div>
              </div>
            </div>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <MessageSquare className="w-8 h-8 text-blue-600" />
              <div>
                <div className="text-blue-900">{statusCounts.revision}</div>
                <div className="text-sm text-blue-700">Revision</div>
              </div>
            </div>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <XCircle className="w-8 h-8 text-red-600" />
              <div>
                <div className="text-red-900">{statusCounts.rejected}</div>
                <div className="text-sm text-red-700">Rejected</div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews List */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b">
            <h2>Submitted Papers</h2>
          </div>
          <div className="divide-y">
            {reviews.map((review) => {
              const statusConfig = getStatusConfig(review.status);
              const StatusIcon = statusConfig.icon;

              return (
                <div 
                  key={review.id} 
                  className="p-6 hover:bg-gray-50 transition-colors cursor-pointer"
                  onClick={() => setSelectedReview(selectedReview === review.id ? null : review.id)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-start gap-3 mb-2">
                        <FileText className="w-5 h-5 text-gray-400 mt-1" />
                        <div className="flex-1">
                          <h3 className="mb-1">{review.paperTitle}</h3>
                          <p className="text-gray-600 mb-3">By {review.authors}</p>
                          
                          <div className="flex flex-wrap gap-4 text-sm">
                            <span className="text-gray-600">
                              Submitted: {new Date(review.submittedDate).toLocaleDateString()}
                            </span>
                            <span className="text-gray-600">
                              Reviewers: {review.reviewers}
                            </span>
                            {review.rating > 0 && (
                              <span className="flex items-center gap-1 text-gray-600">
                                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                {review.rating.toFixed(1)}
                              </span>
                            )}
                            <span className="flex items-center gap-1 text-gray-600">
                              <MessageSquare className="w-4 h-4" />
                              {review.comments} comments
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${statusConfig.bg}`}>
                      <StatusIcon className={`w-4 h-4 ${statusConfig.color}`} />
                      <span className={`text-sm ${statusConfig.color}`}>{statusConfig.label}</span>
                    </div>
                  </div>

                  {selectedReview === review.id && (
                    <div className="mt-4 pl-8 border-t pt-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                          View Full Paper
                        </button>
                        <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                          View Reviews
                        </button>
                        {userRole === 'admin' && (
                          <>
                            <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                              Assign Reviewer
                            </button>
                            <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                              Send Message
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
