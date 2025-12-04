import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { CATEGORIES_LIST, CITIES } from '../constants';
import { InternshipFormData } from '../types';
import { useNotification } from '../context/NotificationContext';

export const SubmitInternship: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const { addNotification } = useNotification();
  
  const [formData, setFormData] = useState<InternshipFormData>({
    companyName: '',
    jobTitle: '',
    category: CATEGORIES_LIST[0],
    city: CITIES[0],
    email: '',
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      setSubmitted(true);
      addNotification(
        'Internship Posted',
        `Your listing for ${formData.jobTitle} has been submitted for review.`,
        'success'
      );
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-10 h-10 text-black" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-3">Submission Successful!</h2>
        <p className="text-gray-600 max-w-md text-lg">
          Thank you for submitting your internship. Our team will review it and publish it shortly.
        </p>
        <button 
          onClick={() => setSubmitted(false)}
          className="mt-8 text-black font-bold hover:underline"
        >
          Submit another internship
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-8 md:p-12">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Post an Internship</h1>
          <p className="text-gray-600 text-lg">
            Reach thousands of talented students and graduates. 
            <span className="font-semibold text-black ml-1">It's Free!</span>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Company Name</label>
              <input
                required
                name="companyName"
                type="text"
                value={formData.companyName}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all"
                placeholder="e.g. Tech Systems PK"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Internship Title</label>
              <input
                required
                name="jobTitle"
                type="text"
                value={formData.jobTitle}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all"
                placeholder="e.g. Junior React Developer"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all bg-white"
              >
                {CATEGORIES_LIST.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">City</label>
              <select
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all bg-white"
              >
                {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Official Email for Applications</label>
            <input
              required
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all"
              placeholder="hr@company.com"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Description & Requirements</label>
            <textarea
              required
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={6}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all"
              placeholder="Describe the role, responsibilities, stipends, and requirements..."
            />
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-black text-white font-bold py-4 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center shadow-lg"
            >
              <Send className="w-5 h-5 mr-2" />
              Submit Internship Post
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};