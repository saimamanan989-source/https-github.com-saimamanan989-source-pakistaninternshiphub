import React from 'react';
import { BookOpen, Users, Heart } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">About Us</h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          Pakistan Internship Hub is the leading platform connecting talented students and fresh graduates with top employers across Pakistan.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
        <div className="text-center p-8 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="w-16 h-16 bg-brandBlue-100 text-brandBlue-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <BookOpen className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold mb-3">Our Mission</h3>
          <p className="text-gray-600">To democratize access to career opportunities and help every Pakistani student find their dream internship.</p>
        </div>
        <div className="text-center p-8 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="w-16 h-16 bg-brandBlue-100 text-brandBlue-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Users className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold mb-3">Student Focused</h3>
          <p className="text-gray-600">We prioritize the needs of students, offering a clean, free, and easy-to-use platform without clutter.</p>
        </div>
        <div className="text-center p-8 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="w-16 h-16 bg-brandBlue-100 text-brandBlue-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold mb-3">Community Driven</h3>
          <p className="text-gray-600">We are building a community where companies and universities collaborate to empower the future workforce.</p>
        </div>
      </div>

      <div className="bg-brandBlue-50 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Who We Are</h2>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            Founded with a vision to simplify the job hunt for students, <span className="font-bold text-brandBlue-700">Pakistan Internship Hub</span> aggregates opportunities from various sectors including IT, Marketing, Engineering, and more. 
            We believe that every student deserves a chance to prove themselves, regardless of their location or background.
          </p>
          <div className="inline-block bg-white px-6 py-3 rounded-lg shadow-sm font-medium text-brandBlue-800">
            Trusted by 5,000+ Students
          </div>
        </div>
        <div className="flex-1 w-full h-64 md:h-80 bg-gray-200 rounded-xl overflow-hidden shadow-lg relative">
           <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Students working together" className="absolute inset-0 w-full h-full object-cover" />
        </div>
      </div>
    </div>
  );
};