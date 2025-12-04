import React, { useState, useEffect } from 'react';
import { Search, MapPin, Loader2, RefreshCcw, BellRing } from 'lucide-react';
import { fetchFreshInternships } from '../services/geminiService';
import { Internship, Category } from '../types';
import { InternshipCard } from '../components/InternshipCard';
import { CITIES } from '../constants';
import { Link } from 'react-router-dom';
import { useNotification } from '../context/NotificationContext';

export const Home: React.FC = () => {
  const [internships, setInternships] = useState<Internship[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  
  // Use global notification system
  const { addNotification } = useNotification();

  const loadData = async () => {
    setLoading(true);
    const data = await fetchFreshInternships();
    setInternships(data);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  // Simulate a live new internship arriving after 8 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      const liveInternship: Internship = {
        id: 'live-' + Date.now(),
        title: 'Fresh React Native Intern',
        company: 'Systems Limited',
        city: 'Lahore',
        address: 'DHA Phase 6, Lahore',
        coordinates: { lat: 31.48, lng: 74.45 },
        category: Category.IT,
        stipend: 'PKR 35,000 / Month',
        postedDate: 'Just now',
        timestamp: Date.now(),
        type: 'On-site',
        description: 'Urgent hiring for a React Native intern. Work on live mobile apps.',
        requirements: ['React Native', 'JavaScript', 'Mobile Dev Passion']
      };
      
      setInternships(prev => [liveInternship, ...prev]);
      
      // Add to global notification bar
      addNotification(
        'New Internship Alert',
        'Systems Limited just posted "Fresh React Native Intern" in Lahore.',
        'info'
      );
      
    }, 8000);

    return () => clearTimeout(timer);
  }, [addNotification]);

  const filteredInternships = internships.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCity = selectedCity ? item.city === selectedCity : true;
    return matchesSearch && matchesCity;
  }).sort((a, b) => {
    // Sort primarily by timestamp (newest first)
    return b.timestamp - a.timestamp;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-black py-16 px-4 md:px-8 shadow-xl text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-white/5"></div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-sm text-white text-xs font-bold rounded-full mb-4 border border-white/20">
            100% Free for Students
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Find Daily Internship <br className="hidden md:block"/> Opportunities in Pakistan
          </h1>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            Connecting students and fresh graduates with top companies in Karachi, Lahore, Islamabad, and beyond.
          </p>
          
          <div className="bg-gray-900 p-2 rounded-xl shadow-2xl max-w-3xl mx-auto flex flex-col md:flex-row gap-2 border border-gray-800">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-3.5 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search by title, skill, or company..." 
                className="w-full pl-12 pr-4 py-3 rounded-lg focus:outline-none text-white bg-gray-900 placeholder-gray-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="w-full md:w-64 relative border-t md:border-t-0 md:border-l border-gray-800">
              <MapPin className="absolute left-4 top-3.5 text-gray-400 w-5 h-5" />
              <select 
                className="w-full pl-12 pr-4 py-3 rounded-lg focus:outline-none text-white bg-gray-900 appearance-none cursor-pointer"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
              >
                <option value="">All Cities</option>
                {CITIES.map(city => <option key={city} value={city}>{city}</option>)}
              </select>
            </div>
            <button className="bg-white text-black font-bold py-3 px-8 rounded-lg hover:bg-gray-200 transition-colors shadow-md">
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
             <h2 className="text-2xl font-bold text-gray-900">Latest Internships</h2>
             <p className="text-gray-500 text-sm mt-1">Updated daily from top companies</p>
          </div>
          <button 
            onClick={loadData}
            className="flex items-center text-sm font-medium text-black hover:bg-gray-100 transition-colors bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-200"
          >
            <RefreshCcw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh List
          </button>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-black animate-spin mb-4" />
            <p className="text-gray-500 font-medium">Fetching latest opportunities...</p>
          </div>
        ) : filteredInternships.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredInternships.map((internship) => (
              <InternshipCard key={internship.id} data={internship} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
               <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">No internships found</h3>
            <p className="text-gray-500">Try adjusting your search or selected city.</p>
            <button 
               onClick={() => {setSearchTerm(''); setSelectedCity('');}}
               className="mt-4 text-black font-bold hover:underline"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-16 bg-black rounded-2xl p-8 md:p-12 text-center relative overflow-hidden">
           <div className="relative z-10">
              <h2 className="text-3xl font-bold text-white mb-4">Are you an Employer?</h2>
              <p className="text-gray-400 mb-8 max-w-2xl mx-auto text-lg">
                Post your internship opportunities for free and reach thousands of talented students from across Pakistan.
              </p>
              <Link to="/submit" className="bg-white text-black font-bold py-3 px-8 rounded-lg hover:bg-gray-200 transition-colors shadow-lg inline-block">
                Post an Internship
              </Link>
           </div>
           {/* Decorative circle */}
           <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-gray-800 rounded-full opacity-20 blur-3xl"></div>
           <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-gray-800 rounded-full opacity-20 blur-3xl"></div>
        </div>
      </div>
    </div>
  );
};