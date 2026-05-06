import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { supabase } from '../lib/supabase';
import { 
  User, 
  Briefcase, 
  Bookmark, 
  Search, 
  Settings, 
  LogOut, 
  Clock, 
  CheckCircle2, 
  ArrowRight,
  Mail,
  MapPin,
  FileText
} from 'lucide-react';

export default function UserDashboard() {
  const { user, profile, signOut } = useAuth();
  const { navigate } = useApp();
  const [applications, setApplications] = useState<any[]>([]);
  const [stats, setStats] = useState({ applied: 0, saved: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch Applications with robust fallback
      let appsData = null;
      const { data: seekerApps, error: seekerError } = await supabase
        .from('applications')
        .select('*, job:jobs(*)')
        .eq('seeker_id', user!.id)
        .order('applied_at', { ascending: false });

      if (!seekerError && seekerApps) {
        appsData = seekerApps;
      } else {
        // Fallback to user_id if seeker_id fails
        const { data: userApps } = await supabase
          .from('applications')
          .select('*, job:jobs(*)')
          .eq('user_id', user!.id)
          .order('applied_at', { ascending: false });
        if (userApps) appsData = userApps;
      }

      if (appsData) {
        setApplications(appsData);
        setStats(prev => ({ ...prev, applied: appsData.length }));
      }

      // Fetch Saved Jobs Count
      const { count } = await supabase
        .from('saved_jobs')
        .select('*', { count: 'exact', head: true })
        .eq('seeker_id', user!.id);
      
      if (count !== null) {
        setStats(prev => ({ ...prev, saved: count }));
      }
    } catch (err) {
      console.error('Error fetching user data:', err);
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
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Top Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">UserPortal</span>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('jobs')}
              className="hidden sm:flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-blue-600"
            >
              <Search className="w-4 h-4" /> Browse Jobs
            </button>
            <div className="h-6 w-px bg-gray-200 mx-2 hidden sm:block" />
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-gray-900">{profile?.full_name}</p>
                <p className="text-[10px] text-gray-500 uppercase tracking-wider">Candidate</p>
              </div>
              <button 
                onClick={() => navigate('contact')}
                className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition"
              >
                <User className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* Welcome Section */}
        <div className="mb-10 bg-gradient-to-r from-blue-600 to-blue-800 rounded-[2.5rem] p-10 text-white shadow-xl shadow-blue-200/50 relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-3xl font-bold mb-2">Welcome back, {profile?.full_name || 'User'}!</h1>
            <p className="text-blue-100 max-w-xl">
              You have {stats.applied} active applications. Check your status below or discover new opportunities that match your profile.
            </p>
            <button 
              onClick={() => navigate('jobs')}
              className="mt-6 px-6 py-3 bg-white text-blue-700 rounded-2xl font-bold text-sm hover:bg-blue-50 transition flex items-center gap-2"
            >
              Search New Jobs <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-400/20 rounded-full -ml-20 -mb-20 blur-2xl" />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm col-span-1 md:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-50 rounded-2xl text-blue-600">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-lg">Active</span>
            </div>
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Jobs Applied</p>
            <h3 className="text-4xl font-bold text-gray-900 mt-1">{stats.applied}</h3>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-50 rounded-2xl text-purple-600">
                <Bookmark className="w-6 h-6" />
              </div>
            </div>
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Saved Jobs</p>
            <h3 className="text-4xl font-bold text-gray-900 mt-1">{stats.saved}</h3>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-center items-center text-center">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-3 text-gray-300">
              <Mail className="w-8 h-8" />
            </div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">No New Messages</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Recent Applications */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">My Applications</h2>
              <button 
                onClick={() => navigate('jobs')}
                className="text-sm font-bold text-blue-600 hover:underline"
              >
                View All
              </button>
            </div>

            <div className="space-y-4">
              {applications.length === 0 ? (
                <div className="bg-white p-10 rounded-[2rem] border border-dashed border-gray-200 text-center">
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Briefcase className="w-8 h-8 text-gray-200" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">No applications yet</h3>
                  <p className="text-sm text-gray-500 mt-1 mb-6">Your dream job is just a search away.</p>
                  <button 
                    onClick={() => navigate('jobs')}
                    className="px-6 py-2 bg-blue-600 text-white rounded-xl font-bold text-sm hover:bg-blue-700 transition"
                  >
                    Find a Job
                  </button>
                </div>
              ) : (
                applications.map((app) => (
                  <div key={app.id} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex flex-col sm:flex-row gap-6">
                      <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-xl font-bold text-blue-700 shrink-0">
                        {app.job?.company_name?.charAt(0) || 'C'}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="text-lg font-bold text-gray-900">{app.job?.title}</h4>
                            <p className="text-blue-600 font-semibold text-sm">{app.job?.company_name}</p>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            app.status === 'applied' ? 'bg-blue-50 text-blue-700' :
                            app.status === 'shortlisted' ? 'bg-green-50 text-green-700' :
                            app.status === 'rejected' ? 'bg-red-50 text-red-700' : 'bg-gray-100 text-gray-700'
                          }`}>
                            {app.status}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {app.job?.location}</span>
                          <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> Applied {new Date(app.applied_at).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Profile Sidebar */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4 shadow-lg shadow-blue-200">
                  {profile?.full_name?.charAt(0) || 'U'}
                </div>
                <h3 className="text-xl font-bold text-gray-900">{profile?.full_name}</h3>
                <p className="text-sm text-gray-500">{profile?.email}</p>
              </div>
              
              <div className="space-y-4 pt-6 border-t border-gray-50">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 font-medium flex items-center gap-2"><FileText className="w-4 h-4" /> Resume</span>
                  <span className="text-blue-600 font-bold">{profile?.resume_filename ? 'Uploaded' : 'Missing'}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 font-medium flex items-center gap-2"><MapPin className="w-4 h-4" /> Location</span>
                  <span className="text-gray-900 font-bold">{profile?.location || 'Not set'}</span>
                </div>
              </div>

              <button 
                onClick={() => navigate('contact')}
                className="w-full mt-8 py-3 bg-gray-900 text-white rounded-2xl font-bold text-sm hover:bg-gray-800 transition flex items-center justify-center gap-2"
              >
                <Settings className="w-4 h-4" /> Edit Profile
              </button>
            </div>

            <div className="bg-gray-900 p-8 rounded-[2rem] text-white overflow-hidden relative">
              <h3 className="text-lg font-bold mb-2">Need help?</h3>
              <p className="text-gray-400 text-sm mb-6 relative z-10">
                Have questions about your applications or account? Our team is here to support your journey.
              </p>
              <button 
                onClick={() => navigate('contact')}
                className="w-full py-3 bg-white text-gray-900 rounded-2xl font-bold text-sm hover:bg-gray-100 transition relative z-10"
              >
                Contact Support
              </button>
              {/* Decorative circle */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/20 rounded-full -mr-16 -mt-16 blur-2xl" />
            </div>

            <button 
              onClick={() => signOut()}
              className="w-full flex items-center justify-center gap-2 text-sm font-bold text-red-600 hover:text-red-700 transition"
            >
              <LogOut className="w-4 h-4" /> Log Out
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
