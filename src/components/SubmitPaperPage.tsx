import { Upload, FileText, CheckCircle } from 'lucide-react';
import { useState } from 'react';

export function SubmitPaperPage() {
  const [formData, setFormData] = useState({
    title: '',
    abstract: '',
    authors: '',
    keywords: '',
    conference: '',
    category: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const conferences = [
    'International Conference on Artificial Intelligence',
    'Global Summit on Climate Change Research',
    'Advances in Medical Technology Symposium',
    'International Economics and Finance Forum',
    'Quantum Computing Workshop',
    'Educational Technology Conference'
  ];

  const categories = [
    'Computer Science',
    'Environmental Science',
    'Medicine',
    'Economics',
    'Physics',
    'Education',
    'Other'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-4">Submit Your Research Paper</h1>
          <p className="text-gray-600">
            Fill out the form below to submit your research paper for review. Make sure all information is accurate.
          </p>
        </div>

        {submitted && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span className="text-green-800">Paper submitted successfully! You will receive confirmation via email.</span>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-sm p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Paper Title */}
            <div>
              <label htmlFor="title" className="block text-gray-700 mb-2">
                Paper Title *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your paper title"
                required
              />
            </div>

            {/* Authors */}
            <div>
              <label htmlFor="authors" className="block text-gray-700 mb-2">
                Authors *
              </label>
              <input
                type="text"
                id="authors"
                name="authors"
                value={formData.authors}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., John Doe, Jane Smith, Dr. Robert Johnson"
                required
              />
            </div>

            {/* Conference Selection */}
            <div>
              <label htmlFor="conference" className="block text-gray-700 mb-2">
                Select Conference *
              </label>
              <select
                id="conference"
                name="conference"
                value={formData.conference}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Choose a conference</option>
                {conferences.map((conf, index) => (
                  <option key={index} value={conf}>{conf}</option>
                ))}
              </select>
            </div>

            {/* Category */}
            <div>
              <label htmlFor="category" className="block text-gray-700 mb-2">
                Category *
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Select a category</option>
                {categories.map((cat, index) => (
                  <option key={index} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Abstract */}
            <div>
              <label htmlFor="abstract" className="block text-gray-700 mb-2">
                Abstract *
              </label>
              <textarea
                id="abstract"
                name="abstract"
                value={formData.abstract}
                onChange={handleChange}
                rows={6}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your paper abstract (250-500 words)"
                required
              />
            </div>

            {/* Keywords */}
            <div>
              <label htmlFor="keywords" className="block text-gray-700 mb-2">
                Keywords *
              </label>
              <input
                type="text"
                id="keywords"
                name="keywords"
                value={formData.keywords}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., machine learning, neural networks, deep learning"
                required
              />
            </div>

            {/* File Upload */}
            <div>
              <label className="block text-gray-700 mb-2">
                Upload Paper (PDF) *
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600 mb-2">Click to upload or drag and drop</p>
                <p className="text-sm text-gray-500">PDF files only (Max 10MB)</p>
                <input type="file" className="hidden" accept=".pdf" />
              </div>
            </div>

            {/* Supporting Documents */}
            <div>
              <label className="block text-gray-700 mb-2">
                Supporting Documents (Optional)
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition-colors cursor-pointer">
                <FileText className="w-10 h-10 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Upload supplementary materials</p>
                <input type="file" className="hidden" multiple />
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Submit Paper
              </button>
              <button
                type="button"
                className="flex-1 border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Save as Draft
              </button>
            </div>
          </form>
        </div>

        {/* Submission Guidelines */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="mb-3 text-blue-900">Submission Guidelines</h3>
          <ul className="space-y-2 text-blue-800">
            <li>• Papers must be original work not published elsewhere</li>
            <li>• Maximum length: 8-10 pages including references</li>
            <li>• Use the conference template provided on the conference page</li>
            <li>• Ensure all authors have approved the submission</li>
            <li>• Papers will undergo double-blind peer review</li>
            <li>• Review process typically takes 4-6 weeks</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
