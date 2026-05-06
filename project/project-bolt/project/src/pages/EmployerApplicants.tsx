import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Application, Job } from '../types';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, Mail, Phone, FileText, Calendar, User, Building2 } from 'lucide-react';

export default function EmployerApplicants() {
  const { navigate, selectedEmployerJobId } = useApp();
  const { user, profile } = useAuth();
  const [job, setJob] = useState<Job | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!selectedEmployerJobId) {
      navigate('employer-dashboard');
      return;
    }
    fetchJobAndApplications();
  }, [selectedEmployerJobId]);

  const fetchJobAndApplications = async () => {
    setLoading(true);
    try {
      // Fetch Job Details
      const { data: jobData } = await supabase
        .from('jobs')
        .select('*')
        .eq('id', selectedEmployerJobId)
        .single();
      
      if (jobData) setJob(jobData as Job);

      // Fetch Applications with Seeker Profiles
      const { data: appsData, error } = await supabase
        .from('applications')
        .select('*, seeker:profiles!seeker_id(*)')
        .eq('job_id', selectedEmployerJobId)
        .order('applied_at', { ascending: false });

      if (appsData) {
        setApplications(appsData as Application[]);
      }
    } catch (err) {
      console.error('Error fetching applicants:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateApplicationStatus = async (appId: string, status: Application['status']) => {
    const { error } = await supabase
      .from('applications')
      .update({ status })
      .eq('id', appId);
    
    if (!error) {
      setApplications(prev => prev.map(app => app.id === appId ? { ...app, status } : app));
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
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigate('admin-dashboard')}
          className="flex items-center gap-2 text-gray-500 hover:text-gray-700 text-sm mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </button>

        <div className="mb-8 rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-blue-600">Applicants for</p>
              <h1 className="mt-2 text-3xl font-bold text-gray-900">{job?.title}</h1>
              <p className="mt-1 text-gray-600">{job?.company_name} · {job?.location}</p>
            </div>
            <div className="bg-blue-50 px-4 py-2 rounded-2xl">
              <span className="text-sm font-semibold text-blue-700">{applications.length} Total Applications</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {applications.length === 0 ? (
            <div className="bg-white rounded-3xl border border-gray-200 p-16 text-center shadow-sm">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-10 h-10 text-gray-300" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900">No applications yet</h2>
              <p className="text-gray-500 mt-2">When candidates apply for this job, they will appear here.</p>
            </div>
          ) : (
            applications.map((app) => (
              <div key={app.id} className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Left Side: Applicant Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-700 font-bold">
                        {app.seeker?.full_name?.charAt(0) || 'U'}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">{app.seeker?.full_name || 'Anonymous Applicant'}</h3>
                        <div className="flex items-center gap-3 text-sm text-gray-500 mt-0.5">
                          <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> {app.seeker?.email}</span>
                          {app.seeker?.phone && <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {app.seeker?.phone}</span>}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <FileText className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                          <div>
                            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Cover Letter / Notes</p>
                            <p className="text-sm text-gray-600 mt-1 whitespace-pre-wrap">{app.cover_letter || 'No cover letter provided.'}</p>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <Calendar className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                          <div>
                            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Applied On</p>
                            <p className="text-sm text-gray-600 mt-1">{new Date(app.applied_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                          </div>
                        </div>
                        {app.resume_url && (
                          <div className="flex items-start gap-3">
                            <FileText className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                            <div>
                              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Resume</p>
                              <a 
                                href={app.resume_url} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-sm text-blue-600 font-medium hover:underline mt-1 block"
                              >
                                View Resume ({app.resume_filename || 'Download'})
                              </a>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Side: Status Management */}
                  <div className="lg:w-64 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-gray-100 pt-6 lg:pt-0 lg:pl-6">
                    <div>
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Status</p>
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                        app.status === 'applied' ? 'bg-blue-50 text-blue-700' :
                        app.status === 'shortlisted' ? 'bg-green-50 text-green-700' :
                        app.status === 'rejected' ? 'bg-red-50 text-red-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {app.status}
                      </span>
                    </div>

                    <div className="mt-6 space-y-2">
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Change Status</p>
                      <div className="grid grid-cols-2 gap-2">
                        <button 
                          onClick={() => updateApplicationStatus(app.id, 'shortlisted')}
                          className="px-3 py-2 bg-green-600 text-white text-xs font-bold rounded-lg hover:bg-green-700 transition"
                        >
                          Shortlist
                        </button>
                        <button 
                          onClick={() => updateApplicationStatus(app.id, 'rejected')}
                          className="px-3 py-2 bg-red-50 text-red-600 border border-red-100 text-xs font-bold rounded-lg hover:bg-red-100 transition"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
