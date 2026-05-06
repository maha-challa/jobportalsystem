import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { SAMPLE_JOBS } from '../data/sampleJobs';
import { ArrowLeft, Briefcase, Calendar, MapPin, Building2, Clock } from 'lucide-react';

export default function AppliedJobs() {
  const { user } = useAuth();
  const { navigate } = useApp();
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchApplications();
    }
  }, [user]);

  const fetchApplications = async () => {
    setLoading(true);
    try {
      console.log("Fetching applications for user:", user?.id);
      
      // Try seeker_id first
      const { data, error } = await supabase
        .from('applications')
        .select('*, job:jobs(*)')
        .eq('seeker_id', user!.id)
        .order('applied_at', { ascending: false });
      
      if (!error && data) {
        console.log("Applications found (seeker_id):", data.length);
        setApplications(data);
      } else {
        // Fallback to user_id
        console.log("Falling back to user_id...");
        const { data: altData, error: altError } = await supabase
          .from('applications')
          .select('*, job:jobs(*)')
          .eq('user_id', user!.id)
          .order('applied_at', { ascending: false });
        
        if (altData) {
          console.log("Applications found (user_id):", altData.length);
          setApplications(altData);
        } else if (altError) {
          console.error("Database Error:", altError);
        }
      }
    } catch (err) {
      console.error('Unexpected error fetching applications:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigate('home')}
          className="flex items-center gap-2 text-gray-500 hover:text-blue-600 font-medium text-sm mb-8 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> 
          Back to Home
        </button>

        <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              My Applied Jobs
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-bold">
                {applications.length}
              </span>
            </h1>
            <p className="text-gray-500 mt-2 text-lg">Track and manage your submitted job applications</p>
          </div>
        </div>

        <div className="space-y-4">
          {applications.length === 0 ? (
            <div className="bg-white rounded-3xl border border-gray-200 p-16 text-center shadow-sm">
              <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Briefcase className="w-10 h-10 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">No applications found</h2>
              <p className="text-gray-500 mt-3 max-w-md mx-auto">
                You haven't applied to any jobs yet. Start exploring thousands of opportunities.
              </p>
              <button 
                onClick={() => navigate('jobs')}
                className="mt-8 px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200"
              >
                Browse Jobs
              </button>
            </div>
          ) : (
            applications.map((app) => {
              let realJobId = app.job_id;
              if (app.job_id === '00000000-0000-0000-0000-000000000000' && app.cover_letter?.startsWith('JOB_ID_META:')) {
                realJobId = app.cover_letter.split('\n')[0].replace('JOB_ID_META:', '');
              }

              const jobDetails = app.job || SAMPLE_JOBS.find(j => j.id === realJobId);
              const logoText = (jobDetails?.company_name || 'UC').split(' ').map((w: any) => w[0]).join('').slice(0, 2).toUpperCase();
              
              return (
                <div key={app.id} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all duration-200 group">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-5">
                      <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-xl font-bold text-blue-700 group-hover:scale-105 transition-transform">
                        {logoText}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                          {jobDetails?.title || 'Unknown Position'}
                        </h3>
                        <div className="flex flex-wrap items-center gap-y-2 gap-x-4 mt-2">
                          <div className="flex items-center gap-1.5 text-sm text-gray-500">
                            <Building2 className="w-4 h-4" />
                            {jobDetails?.company_name || 'Unknown Company'}
                          </div>
                          <div className="flex items-center gap-1.5 text-sm text-gray-500">
                            <MapPin className="w-4 h-4" />
                            {jobDetails?.location || 'Remote'}
                          </div>
                          <div className="flex items-center gap-1.5 text-sm text-gray-500">
                            <Calendar className="w-4 h-4" />
                            Applied {new Date(app.applied_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 pt-4 md:pt-0">
                      <div className="text-right">
                        <div className="flex items-center gap-2 mb-1 justify-end">
                          <Clock className="w-3.5 h-3.5 text-blue-600" />
                          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                            {app.status}
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-400 font-medium">Application review in progress</p>
                      </div>
                      
                      <button 
                        onClick={() => navigate('job-detail', realJobId)}
                        className="px-5 py-2.5 bg-gray-50 text-gray-700 rounded-xl text-sm font-bold hover:bg-blue-600 hover:text-white transition-all"
                      >
                        View Job
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
