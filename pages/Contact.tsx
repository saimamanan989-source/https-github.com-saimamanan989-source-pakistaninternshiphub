import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Loader2 } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate network request
    setTimeout(() => {
        setIsSubmitting(false);
        setIsSent(true);
        setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
        <p className="text-xl text-gray-600">Have questions, suggestions, or want to partner with us? We'd love to hear from you.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Get in Touch</h2>
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="flex-shrink-0 bg-brandBlue-50 p-3 rounded-lg">
                  <Mail className="w-6 h-6 text-brandBlue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Email</p>
                  <p className="text-gray-600 text-lg">support@pakinternhub.com</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 bg-brandBlue-50 p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-brandBlue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Phone</p>
                  <p className="text-gray-600 text-lg">+92 300 1234567</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 bg-brandBlue-50 p-3 rounded-lg">
                  <MapPin className="w-6 h-6 text-brandBlue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Office</p>
                  <p className="text-gray-600 text-lg">Main Boulevard, Gulberg III, Lahore, Pakistan</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 relative overflow-hidden">
          {isSent ? (
             <div className="absolute inset-0 bg-white flex flex-col items-center justify-center text-center p-8 animate-in fade-in">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                <p className="text-gray-600 mb-6">Thanks for reaching out. We will get back to you within 24 hours.</p>
                <button 
                    onClick={() => setIsSent(false)}
                    className="text-brandBlue-600 font-bold hover:underline"
                >
                    Send another message
                </button>
             </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Send a Message</h2>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Your Name</label>
                <input 
                    required
                    type="text" 
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brandBlue-500 focus:border-transparent outline-none transition-all" 
                    placeholder="Ali Khan" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
                <input 
                    required
                    type="email" 
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brandBlue-500 focus:border-transparent outline-none transition-all" 
                    placeholder="ali@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Message</label>
                <textarea 
                    required
                    rows={5} 
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brandBlue-500 focus:border-transparent outline-none transition-all" 
                    placeholder="How can we help you?" 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                />
              </div>
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-brandBlue-600 text-white font-bold py-3 rounded-lg hover:bg-brandBlue-700 transition-colors flex items-center justify-center shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                    <>
                        <Send className="w-5 h-5 mr-2" />
                        Send Message
                    </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};