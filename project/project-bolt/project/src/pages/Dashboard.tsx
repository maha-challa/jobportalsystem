import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { supabase } from '../lib/supabase';
import { SAMPLE_JOBS } from '../data/sampleJobs';

export default function Dashboard() {
  const { user, profile } = useAuth();
  const { navigate, navigateEmployerJob } = useApp();

  if (!user || !profile) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-semibold text-gray-900">Dashboard</h1>
        <p className="mt-4 text-gray-600">Please sign in to view your dashboard.</p>
        <button
          onClick={() => navigate('login')}
          className="mt-6 inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
        >
          Go to Sign In
        </button>
      </div>
    );
  }

  const title =
    profile.role === 'employer'
      ? 'Employer Dashboard'
      : profile.role === 'admin'
      ? 'Admin Dashboard'
      : 'Job Seeker Dashboard';

  const [myJobs, setMyJobs] = useState<any[]>([]);
  const [myApplications, setMyApplications] = useState<any[]>([]);
  const [loadingJobs, setLoadingJobs] = useState(false);

  useEffect(() => {
    if (user) {
      if (profile?.role === 'employer' || profile?.role === 'admin') {
        fetchMyJobs();
      } else if (profile?.role === 'seeker') {
        fetchMyApplications();
      }
    }
  }, [user, profile]);

  const fetchMyJobs = async () => {
    setLoadingJobs(true);
    const { data } = await supabase
      .from('jobs')
      .select('*')
      .eq('employer_id', user!.id)
      .order('created_at', { ascending: false });
    
    if (data) setMyJobs(data);
    setLoadingJobs(false);
  };

  const fetchMyApplications = async () => {
    setLoadingJobs(true);
    try {
      // First try to get applications
      const { data: apps, error } = await supabase
        .from('applications')
        .select('*, job:jobs(*)')
        .eq('seeker_id', user!.id)
        .order('applied_at', { ascending: false });
      
      if (apps) {
        setMyApplications(apps);
      } else if (error) {
        console.error("Fetch Applications Error:", error);
      }
    } catch (err) {
      console.error("Dashboard fetch error:", err);
    } finally {
      setLoadingJobs(false);
    }
  };

  const isManagement = profile.role === 'employer' || profile.role === 'admin';

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8 rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600">{profile.role} portal</p>
            <h1 className="mt-2 text-3xl font-semibold text-gray-900">{title}</h1>
            <p className="mt-3 text-gray-600 max-w-2xl">
              Welcome back, {profile.full_name || 'User'}. Use this page to manage your account,
              view jobs, and access your profile tools.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => navigate('jobs')}
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Browse Jobs
            </button>
            {isManagement && (
              <button
                onClick={() => navigate('employer-post-job')}
                className="inline-flex items-center justify-center rounded-full bg-gray-900 px-5 py-3 text-sm font-semibold text-white hover:bg-gray-800"
              >
                Post a Job
              </button>
            )}
          </div>
        </div>
      </div>

      {isManagement && (
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Jobs You've Posted</h2>
          {loadingJobs ? (
            <div className="flex justify-center py-10">
              <div className="animate-spin w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full" />
            </div>
          ) : myJobs.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-gray-300 bg-gray-50 p-10 text-center">
              <p className="text-gray-500">You haven't posted any jobs yet.</p>
              <button 
                onClick={() => navigate('employer-post-job')}
                className="mt-4 text-blue-600 font-semibold hover:underline"
              >
                Post your first job
              </button>
            </div>
          ) : (
            <div className="grid gap-4">
              {myJobs.map((job) => (
                <div key={job.id} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="font-bold text-gray-900">{job.title}</h3>
                      <p className="text-sm text-gray-500">{job.location} · {job.category}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right hidden sm:block">
                        <p className="text-lg font-bold text-blue-600">{job.applications_count || 0}</p>
                        <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Applications</p>
                      </div>
                      <button 
                        onClick={() => navigateEmployerJob(job.id)}
                        className="px-5 py-2.5 bg-blue-50 text-blue-700 rounded-xl text-sm font-bold hover:bg-blue-100 transition"
                      >
                        View Applicants
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {profile?.role === 'seeker' && (
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Applied Jobs</h2>
          {loadingJobs ? (
            <div className="flex justify-center py-10">
              <div className="animate-spin w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full" />
            </div>
          ) : myApplications.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-gray-300 bg-gray-50 p-10 text-center">
              <p className="text-gray-500">You haven't applied to any jobs yet.</p>
              <button 
                onClick={() => navigate('jobs')}
                className="mt-4 text-blue-600 font-semibold hover:underline"
              >
                Find your first job
              </button>
            </div>
          ) : (
            <div className="grid gap-4">
              {myApplications.map((app) => {
                const jobDetails = app.job || SAMPLE_JOBS.find(j => j.id === app.job_id);
                return (
                  <div key={app.id} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h3 className="font-bold text-gray-900">{jobDetails?.title || 'Unknown Position'}</h3>
                        <p className="text-sm text-gray-500">{jobDetails?.company_name || 'Unknown Company'} · {jobDetails?.location || 'Remote'}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">{app.status}</p>
                          <p className="text-[10px] text-gray-400">Applied on {new Date(app.applied_at).toLocaleDateString()}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900">Profile</h2>
          <p className="mt-3 text-sm text-gray-600">Manage your profile settings and update your contact details.</p>
          <div className="mt-5 space-y-2 text-sm text-gray-700">
            <p><span className="font-medium">Name:</span> {profile.full_name}</p>
            <p><span className="font-medium">Email:</span> {profile.email}</p>
            <p><span className="font-medium">Role:</span> {profile.role}</p>
          </div>
        </div>

        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900">Activity</h2>
          <p className="mt-3 text-sm text-gray-600">Quick access to your recent activity and next steps.</p>
          <ul className="mt-5 space-y-3 text-sm text-gray-700">
            <li>- View available job listings</li>
            <li>- Track applications and saved jobs</li>
            <li>- Update your profile and preferences</li>
          </ul>
        </div>

        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900">Support</h2>
          <p className="mt-3 text-sm text-gray-600">Need help? Reach out if you have questions or want to update your account.</p>
          <button
            onClick={() => navigate('contact')}
            className="mt-6 inline-flex items-center justify-center rounded-full bg-gray-900 px-5 py-3 text-sm font-semibold text-white hover:bg-gray-800"
          >
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
}
