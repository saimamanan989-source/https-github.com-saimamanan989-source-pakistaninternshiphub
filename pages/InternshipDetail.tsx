import React, { useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { MapPin, Building2, Wallet, Clock, ArrowLeft, CheckCircle2, Share2, Briefcase, X, Upload, ShieldCheck, Loader2 } from 'lucide-react';
import { Internship } from '../types';
import { STATIC_INTERNSHIPS } from '../constants';
import { useNotification } from '../context/NotificationContext';

export const InternshipDetail: React.FC = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { addNotification } = useNotification();
  
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form State
  const [applicationForm, setApplicationForm] = useState({
    name: '',
    email: '',
    phone: '',
    cv: null as File | null
  });
  
  let internship: Internship | undefined = location.state?.internship;

  if (!internship && id) {
    internship = STATIC_INTERNSHIPS.find(i => i.id === id);
  }

  if (!internship) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Internship Not Found</h2>
        <p className="text-gray-600 mb-6">The internship you are looking for is no longer available or the link is invalid.</p>
        <button 
          onClick={() => navigate('/')}
          className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition-colors"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const handleApplyClick = () => {
    setIsApplyModalOpen(true);
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // 1. Immediate Notification: Application Submitted
      addNotification(
        'Application Submitted',
        `You successfully applied for ${internship?.title} at ${internship?.company}.`,
        'success'
      );

      // 2. Simulated "CV Accepted/Shortlisted" Notification after 5 seconds
      // This fulfills the user request to see "CV accepted or rejected" in notifications
      setTimeout(() => {
        const statuses = [
            { title: 'CV Shortlisted!', msg: `Great news! Your CV for ${internship?.company} has been shortlisted by the HR team.`, type: 'success' },
            { title: 'Application Viewed', msg: `${internship?.company} has viewed your application profile.`, type: 'info' }
        ] as const;
        
        // Randomly pick one for demo purposes
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        
        addNotification(status.title, status.msg, status.type);
      }, 5000);

    }, 2000);
  };

  const closeModals = () => {
    setIsApplyModalOpen(false);
    setTimeout(() => {
        setIsSuccess(false);
        setApplicationForm({ name: '', email: '', phone: '', cv: null });
    }, 300);
  };

  const isRemote = internship.city.toLowerCase() === 'remote';
  const mapAddress = internship.address || `${internship.company}, ${internship.city}, Pakistan`;
  const mapQuery = encodeURIComponent(mapAddress);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-500 hover:text-black mb-6 transition-colors font-medium"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Listings
      </button>

      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="p-8 border-b border-gray-100 bg-gray-50">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div>
              <span className="inline-block px-3 py-1 bg-gray-200 text-gray-800 text-sm font-semibold rounded-full mb-3">
                {internship.category}
              </span>
              <h1 className="text-3xl font-extrabold text-gray-900 mb-2">{internship.title}</h1>
              <div className="flex items-center text-gray-600 text-lg">
                <Building2 className="w-5 h-5 mr-2 text-gray-400" />
                <span className="font-semibold">{internship.company}</span>
              </div>
            </div>
            <div className="flex flex-col gap-2 min-w-[200px]">
               <button 
                 onClick={handleApplyClick}
                 className="w-full text-white font-bold py-3 px-6 rounded-lg transition-colors shadow-md flex items-center justify-center bg-black hover:bg-gray-800"
               >
                 Apply Now
               </button>
               <button className="w-full bg-white text-gray-700 font-medium py-2 px-6 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center">
                 <Share2 className="w-4 h-4 mr-2" /> Share
               </button>
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 border-b border-gray-100 divide-x divide-gray-100">
          <div className="p-6 text-center">
            <MapPin className="w-6 h-6 mx-auto text-gray-400 mb-2" />
            <p className="text-sm text-gray-500">Location</p>
            <p className="font-semibold text-gray-900">{internship.city}</p>
          </div>
          <div className="p-6 text-center">
            <Briefcase className="w-6 h-6 mx-auto text-gray-400 mb-2" />
            <p className="text-sm text-gray-500">Type</p>
            <p className="font-semibold text-gray-900">{internship.type}</p>
          </div>
          <div className="p-6 text-center">
            <Wallet className="w-6 h-6 mx-auto text-gray-400 mb-2" />
            <p className="text-sm text-gray-500">Stipend</p>
            <p className="font-semibold text-gray-900">{internship.stipend}</p>
          </div>
          <div className="p-6 text-center">
            <Clock className="w-6 h-6 mx-auto text-gray-400 mb-2" />
            <p className="text-sm text-gray-500">Posted</p>
            <p className="font-semibold text-gray-900">{internship.postedDate}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 md:p-10 space-y-8">
          
          {/* Safety Disclaimer */}
          <div className="bg-gray-100 border border-gray-200 rounded-xl p-4 flex items-start gap-3">
            <ShieldCheck className="w-6 h-6 text-black flex-shrink-0 mt-0.5" />
            <div>
                <h4 className="font-bold text-gray-900 text-sm">100% Free Service</h4>
                <p className="text-gray-600 text-xs mt-1">
                    Pakistan Internship Hub is a free platform. Never pay money for any internship application or interview. Report suspicious listings immediately.
                </p>
            </div>
          </div>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">About the Internship</h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              {internship.description || 
              "This is a great opportunity to start your career. The company offers a dynamic environment where you can learn and grow. You will be working closely with the team to assist in daily operations and projects."}
            </p>
          </section>

          {internship.requirements && (
            <section>
               <h2 className="text-xl font-bold text-gray-900 mb-4">Requirements</h2>
               <ul className="space-y-3">
                 {internship.requirements.map((req, idx) => (
                   <li key={idx} className="flex items-start">
                     <CheckCircle2 className="w-5 h-5 text-gray-500 mr-3 mt-0.5 flex-shrink-0" />
                     <span className="text-gray-700">{req}</span>
                   </li>
                 ))}
               </ul>
            </section>
          )}
          
          {!isRemote && (
            <section className="mt-8">
               <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-5 h-5 text-black" />
                  <h3 className="text-lg font-bold text-gray-900">Office Location</h3>
               </div>
               
               {internship.address && (
                  <p className="text-gray-600 mb-3 text-sm">{internship.address}</p>
               )}

               <div className="w-full h-96 bg-gray-100 rounded-xl overflow-hidden shadow-sm border border-gray-200 relative">
                  <iframe 
                      width="100%" 
                      height="100%" 
                      style={{ border: 0 }}
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                      src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                      title="Internship Company Location"
                  ></iframe>
               </div>
            </section>
          )}

          <div className="bg-gray-100 rounded-xl p-6 border border-gray-200 mt-8">
            <h3 className="font-bold text-gray-900 mb-2">Ready to Apply?</h3>
            <p className="text-gray-600 mb-4">
              Click the "Apply Now" button to submit your CV instantly to {internship.company}.
            </p>
            <button 
                onClick={handleApplyClick}
                className="inline-flex items-center text-white bg-black hover:bg-gray-800 font-bold py-2 px-4 rounded-lg transition-colors shadow-sm"
            >
                Start Application
            </button>
          </div>
        </div>
      </div>

      {/* Application Modal */}
      {isApplyModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm transition-opacity">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
                {isSuccess ? (
                    <div className="p-10 flex flex-col items-center text-center">
                        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                            <CheckCircle2 className="w-10 h-10 text-black" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Application Sent!</h2>
                        <p className="text-gray-600 mb-6">
                            Your application for <strong>{internship.title}</strong> at <strong>{internship.company}</strong> has been submitted successfully. Good luck!
                        </p>
                        <button 
                            onClick={closeModals}
                            className="bg-gray-900 text-white font-bold py-2 px-6 rounded-lg hover:bg-black transition-colors"
                        >
                            Close
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                            <h3 className="font-bold text-lg text-gray-900">Apply for Internship</h3>
                            <button onClick={closeModals} className="text-gray-400 hover:text-gray-600">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-6">
                            <form onSubmit={handleApplySubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                    <input 
                                        required 
                                        type="text" 
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                                        placeholder="Enter your full name"
                                        value={applicationForm.name}
                                        onChange={(e) => setApplicationForm({...applicationForm, name: e.target.value})}
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                        <input 
                                            required 
                                            type="email" 
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                                            placeholder="john@example.com"
                                            value={applicationForm.email}
                                            onChange={(e) => setApplicationForm({...applicationForm, email: e.target.value})}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                                        <input 
                                            required 
                                            type="tel" 
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                                            placeholder="0300-1234567"
                                            value={applicationForm.phone}
                                            onChange={(e) => setApplicationForm({...applicationForm, phone: e.target.value})}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Upload CV / Resume</label>
                                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors cursor-pointer group relative">
                                        <input 
                                            type="file" 
                                            required 
                                            accept=".pdf,.doc,.docx"
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                            onChange={(e) => setApplicationForm({...applicationForm, cv: e.target.files ? e.target.files[0] : null})}
                                        />
                                        <Upload className="w-8 h-8 text-gray-400 mb-2 group-hover:text-black" />
                                        {applicationForm.cv ? (
                                            <span className="text-sm font-medium text-gray-900 truncate max-w-xs">{applicationForm.cv.name}</span>
                                        ) : (
                                            <>
                                                <span className="text-sm font-medium text-gray-600">Click to upload CV</span>
                                                <span className="text-xs text-gray-400 mt-1">PDF or Word (Max 5MB)</span>
                                            </>
                                        )}
                                    </div>
                                </div>
                                <div className="pt-2">
                                    <button 
                                        type="submit" 
                                        disabled={isSubmitting}
                                        className="w-full bg-black text-white font-bold py-3 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                                Sending...
                                            </>
                                        ) : (
                                            "Submit Application"
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </>
                )}
            </div>
        </div>
      )}
    </div>
  );
};