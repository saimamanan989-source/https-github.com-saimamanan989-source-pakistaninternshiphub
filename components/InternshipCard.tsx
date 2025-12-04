import React, { useState, useEffect } from 'react';
import { MapPin, Building2, Wallet, Clock, ArrowRight, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Internship } from '../types';

interface Props {
  data: Internship;
}

export const InternshipCard: React.FC<Props> = ({ data }) => {
  const [timeLabel, setTimeLabel] = useState(data.postedDate);

  useEffect(() => {
    const updateTime = () => {
      const now = Date.now();
      const diff = now - data.timestamp;
      
      const minutes = Math.floor(diff / 60000);
      const hours = Math.floor(diff / 3600000);
      const days = Math.floor(diff / 86400000);

      if (minutes < 1) {
        setTimeLabel('Just now');
      } else if (minutes < 60) {
        setTimeLabel(`${minutes} min${minutes !== 1 ? 's' : ''} ago`);
      } else if (hours < 24) {
        setTimeLabel(`${hours} hour${hours !== 1 ? 's' : ''} ago`);
      } else if (days === 1) {
        setTimeLabel('Yesterday');
      } else {
        setTimeLabel(`${days} days ago`);
      }
    };

    updateTime(); // Initial run
    const interval = setInterval(updateTime, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [data.timestamp]);

  // Check if the internship is "New" (less than 6 hours old)
  const isNew = (Date.now() - data.timestamp) < (6 * 60 * 60 * 1000);

  return (
    <div className={`bg-white rounded-xl shadow-sm border ${isNew ? 'border-black' : 'border-gray-200'} hover:shadow-md transition-all duration-300 flex flex-col group relative overflow-hidden h-full`}>
      
      {isNew && (
        <div className="absolute top-0 right-0 bg-black text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg z-10 flex items-center shadow-sm">
          <Zap className="w-3 h-3 mr-1 fill-current" /> NEW
        </div>
      )}

      <div className="p-5 flex-1">
        <div className="flex justify-between items-start mb-3">
          <span className="inline-block px-2.5 py-1 bg-gray-100 text-gray-800 text-xs font-bold rounded-full border border-gray-200">
            {data.category}
          </span>
          <span className={`text-xs flex items-center font-medium ${isNew ? 'text-black font-bold' : 'text-gray-400'}`}>
            <Clock className="w-3 h-3 mr-1" /> {timeLabel}
          </span>
        </div>
        
        <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight group-hover:text-brandBlue-600 transition-colors line-clamp-2">
          {data.title}
        </h3>
        
        <div className="flex items-center text-gray-600 mb-4">
          <Building2 className="w-4 h-4 mr-2" />
          <span className="text-sm font-medium truncate">{data.company}</span>
        </div>

        <div className="space-y-2 text-sm text-gray-500 border-t border-gray-100 pt-3">
          <div className="flex items-center">
            <MapPin className="w-4 h-4 mr-2 text-gray-400" />
            <span className="truncate">{data.city} • {data.type}</span>
          </div>
          <div className="flex items-center">
            <Wallet className="w-4 h-4 mr-2 text-gray-400" />
            {data.stipend}
          </div>
        </div>
      </div>

      <div className="px-5 py-4 bg-gray-50 mt-auto rounded-b-xl border-t border-gray-100">
        <Link 
          to={`/internship/${data.id}`}
          state={{ internship: data }}
          className="w-full bg-white text-gray-900 font-bold py-2.5 px-4 border border-gray-300 rounded-lg hover:bg-black hover:text-white hover:border-transparent transition-all duration-300 flex items-center justify-center group"
        >
          Apply Now
          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
};