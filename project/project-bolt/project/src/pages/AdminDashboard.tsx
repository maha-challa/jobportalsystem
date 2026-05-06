import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { supabase } from '../lib/supabase';
import { 
  LayoutDashboard, 
  PlusCircle, 
  Briefcase, 
  Users, 
  Settings, 
  LogOut, 
  ExternalLink, 
  MoreVertical,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  AlertCircle,
  ChevronDown
} from 'lucide-react';

export default function AdminDashboard() {
  const { user, profile, signOut } = useAuth();
  const { navigate, navigateEmployerJob } = useApp();
  const [jobs, setJobs] = useState<any[]>([]);
  const [stats, setStats] = useState({ totalJobs: 0, totalApps: 0, activeJobs: 0 });
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch Jobs
      const { data: jobsData } = await supabase
        .from('jobs')
        .select('*')
        .eq('employer_id', user!.id)
        .order('created_at', { ascending: false });

      if (jobsData) {
        setJobs(jobsData);
        const totalApps = jobsData.reduce((acc, job) => acc + (job.applications_count || 0), 0);
        const activeJobs = jobsData.filter(j => j.status === 'approved').length;
        setStats({ totalJobs: jobsData.length, totalApps, activeJobs });
      }
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredJobs = jobs.filter(job => 
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    job.company_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteJob = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      const { error } = await supabase.from('jobs').delete().eq('id', id);
      if (!error) {
        setJobs(prev => prev.filter(j => j.id !== id));
      }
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
    <div className="min-h-screen bg-[#F8FAFC] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden lg:flex flex-col sticky top-0 h-screen">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">AdminPanel</span>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-blue-600 bg-blue-50 rounded-xl font-semibold">
            <LayoutDashboard className="w-5 h-5" />
            Overview
          </button>
          <button 
            onClick={() => navigate('jobs')}
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl transition font-medium"
          >
            <ExternalLink className="w-5 h-5" />
            Live Site
          </button>
          <button 
            onClick={() => navigate('employer-applicants')}
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl transition font-medium"
          >
            <Users className="w-5 h-5" />
            Applicants
          </button>
          <button 
            onClick={() => navigate('employer-post-job')}
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl transition font-medium"
          >
            <PlusCircle className="w-5 h-5" />
            Post New Job
          </button>
          <button 
            onClick={() => navigate('contact')}
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl transition font-medium"
          >
            <Settings className="w-5 h-5" />
            Settings
          </button>
        </nav>
        <div className="p-4 border-t border-gray-100">
          <button 
            onClick={() => { signOut(); navigate('login'); }}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition font-medium"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 overflow-auto">
        <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-sm text-gray-500">Manage your jobs and review applications</p>
          </div>
        </header>

        <div className="p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-blue-50 rounded-xl text-blue-600">
                  <Briefcase className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-lg">+12%</span>
              </div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Total Jobs Posted</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">{stats.totalJobs}</h3>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-purple-50 rounded-xl text-purple-600">
                  <Users className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-lg">New</span>
              </div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Total Applications</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">{stats.totalApps}</h3>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-green-50 rounded-xl text-green-600">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
              </div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Active Listings</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">{stats.activeJobs}</h3>
            </div>
          </div>

          {/* Jobs Management Section */}
          <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="text-xl font-bold text-gray-900">Manage Your Jobs</h2>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="Search jobs..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-400 w-full sm:w-64"
                  />
                </div>
                <button 
                  onClick={() => navigate('employer-post-job')}
                  className="px-4 py-2 bg-gray-900 text-white rounded-xl text-sm font-bold hover:bg-gray-800 transition flex items-center gap-2 whitespace-nowrap"
                >
                  <PlusCircle className="w-4 h-4" />
                  Post Job
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 text-[11px] font-bold text-gray-400 uppercase tracking-[0.15em]">
                    <th className="px-6 py-4">Job Title & Category</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-center">Applicants</th>
                    <th className="px-6 py-4">Posted Date</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredJobs.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                        No jobs found. Start by posting a new job.
                      </td>
                    </tr>
                  ) : (
                    filteredJobs.map((job) => (
                      <tr key={job.id} className="hover:bg-gray-50 transition">
                        <td className="px-6 py-4">
                          <div className="font-bold text-gray-900">{job.title}</div>
                          <div className="text-xs text-gray-500 mt-0.5">{job.category} · {job.location}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            job.status === 'approved' ? 'bg-green-50 text-green-700' : 
                            job.status === 'pending' ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-700'
                          }`}>
                            {job.status === 'approved' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                            {job.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <button 
                            onClick={() => navigateEmployerJob(job.id)}
                            className="inline-flex flex-col items-center group"
                          >
                            <span className="text-lg font-bold text-blue-600 group-hover:underline">{job.applications_count || 0}</span>
                            <span className="text-[10px] text-gray-400 font-bold uppercase group-hover:text-blue-500">Review</span>
                          </button>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500">
                          {new Date(job.created_at).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button 
                              onClick={() => navigateEmployerJob(job.id)}
                              className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                              title="View Applicants"
                            >
                              <Users className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleDeleteJob(job.id)}
                              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                              title="Delete Job"
                            >
                              <AlertCircle className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
          {/* Recent Applications Section */}
          <div className="mt-10">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Applications</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {jobs.flatMap(j => (j.recent_apps || []).map((app: any) => ({ ...app, jobTitle: j.title }))).slice(0, 3).map((app, i) => (
                <div key={i} className="bg-white p-5 rounded-3xl border border-gray-200 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">New Application</h4>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider">{app.jobTitle}</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 line-clamp-2 mb-4">
                    Someone has just applied for this position. Review their profile to move forward.
                  </p>
                  <button 
                    onClick={() => navigateEmployerJob(app.job_id)}
                    className="w-full py-2 bg-gray-50 text-gray-700 text-[10px] font-bold uppercase tracking-widest rounded-xl hover:bg-gray-100 transition"
                  >
                    View Details
                  </button>
                </div>
              ))}
              {stats.totalApps === 0 && (
                <div className="col-span-full py-10 bg-white rounded-3xl border border-dashed border-gray-200 text-center text-gray-400 text-sm">
                  No recent application activity.
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
