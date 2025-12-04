import React, { useState, useEffect } from 'react';
import { Internship, Category } from '../types';
import { fetchFreshInternships } from '../services/geminiService';
import { InternshipCard } from '../components/InternshipCard';
import { CATEGORIES_LIST } from '../constants';
import { Code, PenTool, Megaphone, Video, Wrench, GraduationCap, DollarSign, Share2, Globe, Loader2, Briefcase, FileText, HeartPulse, Feather, UserPlus, Calculator } from 'lucide-react';

export const Categories: React.FC = () => {
  const [internships, setInternships] = useState<Internship[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const data = await fetchFreshInternships();
      setInternships(data);
      setLoading(false);
    };
    load();
  }, []);

  const filtered = selectedCategory === 'All' 
    ? internships 
    : internships.filter(i => i.category === selectedCategory);

  const getIcon = (cat: Category) => {
    switch(cat) {
      case Category.IT: return <Code className="w-5 h-5" />;
      case Category.GRAPHIC_DESIGN: return <PenTool className="w-5 h-5" />;
      case Category.MARKETING: return <Megaphone className="w-5 h-5" />;
      case Category.VIDEO_EDITING: return <Video className="w-5 h-5" />;
      case Category.ENGINEERING: return <Wrench className="w-5 h-5" />;
      case Category.TEACHING: return <GraduationCap className="w-5 h-5" />;
      case Category.SALES: return <DollarSign className="w-5 h-5" />;
      case Category.SOCIAL_MEDIA: return <Share2 className="w-5 h-5" />;
      case Category.OFFICE_WORK: return <FileText className="w-5 h-5" />;
      case Category.REMOTE: return <Globe className="w-5 h-5" />;
      case Category.MEDICAL: return <HeartPulse className="w-5 h-5" />;
      case Category.CONTENT_WRITING: return <Feather className="w-5 h-5" />;
      case Category.HR: return <UserPlus className="w-5 h-5" />;
      case Category.FINANCE: return <Calculator className="w-5 h-5" />;
      default: return <Briefcase className="w-5 h-5" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Browse Internships by Category</h1>
        <p className="text-gray-600">Select a category to filter the latest opportunities.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-12">
        <button
           onClick={() => setSelectedCategory('All')}
           className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-3 transition-all ${
             selectedCategory === 'All' 
             ? 'bg-brandBlue-600 text-white border-brandBlue-600 shadow-lg transform scale-105' 
             : 'bg-white border-gray-200 text-gray-600 hover:border-brandBlue-300 hover:shadow-md'
           }`}
        >
          <span className="font-semibold">All Categories</span>
        </button>
        {CATEGORIES_LIST.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-3 transition-all ${
              selectedCategory === cat
              ? 'bg-brandBlue-600 text-white border-brandBlue-600 shadow-lg transform scale-105'
              : 'bg-white border-gray-200 text-gray-600 hover:border-brandBlue-300 hover:shadow-md'
            }`}
          >
            {getIcon(cat)}
            <span className="font-medium text-sm text-center">{cat}</span>
          </button>
        ))}
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-6 pb-2 border-b border-gray-200 text-gray-800">
          {selectedCategory === 'All' ? 'All Internships' : `${selectedCategory}`}
        </h2>
        
        {loading ? (
           <div className="flex justify-center py-20">
             <Loader2 className="w-10 h-10 text-brandBlue-600 animate-spin" />
           </div>
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map(item => <InternshipCard key={item.id} data={item} />)}
          </div>
        ) : (
          <div className="text-center py-16 text-gray-500 bg-white rounded-xl border border-dashed">
            <Briefcase className="w-12 h-12 mx-auto text-gray-300 mb-3" />
            <p>No internships found in this category right now.</p>
          </div>
        )}
      </div>
    </div>
  );
};