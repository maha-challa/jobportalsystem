import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { JOB_CATEGORIES, JOB_TYPES, EXPERIENCE_LEVELS } from '../types';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';

export default function EmployerPostJob() {
  const { navigate } = useApp();
  const { user, profile } = useAuth();

  const [title, setTitle] = useState('');
  const [companyName, setCompanyName] = useState(profile?.full_name || '');
  const [description, setDescription] = useState('');
  const [requirements, setRequirements] = useState('');
  const [location, setLocation] = useState('Chennai');
  const [category, setCategory] = useState(JOB_CATEGORIES[0] || 'Information Technology');
  const [jobType, setJobType] = useState(JOB_TYPES[0]?.value || 'full-time');
  const [experienceLevel, setExperienceLevel] = useState(EXPERIENCE_LEVELS[1]?.value || 'mid');
  const [salaryMin, setSalaryMin] = useState('');
  const [salaryMax, setSalaryMax] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const isManagement = profile?.role === 'employer' || profile?.role === 'admin';

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusMessage('');

    if (!user || !isManagement) {
      setStatusMessage('You must be signed in as an employer or admin to post a job.');
      return;
    }

    if (!title.trim() || !companyName.trim() || !description.trim() || !requirements.trim() || !location.trim()) {
      setStatusMessage('Please complete all required fields.');
      return;
    }

    setSubmitting(true);

    const { error } = await supabase.from('jobs').insert([
      {
        employer_id: user.id,
        title: title.trim(),
        company_name: companyName.trim(),
        description: description.trim(),
        requirements: requirements.trim(),
        location: location.trim(),
        category,
        job_type: jobType,
        experience_level: experienceLevel,
        created_at: new Date().toISOString(),
      },
    ]);

    if (error) {
      setStatusMessage(error.message || 'Unable to post the job. Please try again.');
      console.error('Job post error:', error);
    } else {
      setStatusMessage('Job posted successfully!');
      setTitle('');
      setDescription('');
      setRequirements('');
      setSalaryMin('');
      setSalaryMax('');
      setIsFeatured(false);
    }

    setSubmitting(false);
  };

  if (!user || !profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-16">
        <div className="max-w-xl w-full bg-white rounded-3xl p-8 shadow-sm border border-gray-200 text-center">
          <h1 className="text-2xl font-semibold text-gray-900 mb-4">Management access required</h1>
          <p className="text-sm text-gray-600 mb-6">Please sign in with an employer or admin account to post jobs.</p>
          <button
            onClick={() => navigate('login')}
            className="inline-flex items-center justify-center rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }

  if (!isManagement) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-16">
        <div className="max-w-xl w-full bg-white rounded-3xl p-8 shadow-sm border border-gray-200 text-center">
          <h1 className="text-2xl font-semibold text-gray-900 mb-4">Management role required</h1>
          <p className="text-sm text-gray-600 mb-6">Only employers or admins can post new jobs on this site.</p>
          <button
            onClick={() => navigate('seeker-dashboard')}
            className="inline-flex items-center justify-center rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Post a New Job</h1>
          <p className="text-gray-600">Create a job listing and make it visible to job seekers across the portal.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">

          <div className="grid gap-6 lg:grid-cols-2">
            <label className="space-y-2 text-sm text-gray-700">
              <span>Job Title</span>
              <input
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                placeholder="Senior Product Manager"
                required
              />
            </label>
            <label className="space-y-2 text-sm text-gray-700">
              <span>Company Name</span>
              <input
                value={companyName}
                onChange={e => setCompanyName(e.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                required
              />
            </label>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <label className="space-y-2 text-sm text-gray-700">
              <span>Location</span>
              <input
                value={location}
                onChange={e => setLocation(e.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                required
              />
            </label>
            <label className="space-y-2 text-sm text-gray-700">
              <span>Category</span>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              >
                {JOB_CATEGORIES.map(item => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <label className="space-y-2 text-sm text-gray-700">
              <span>Job Type</span>
              <select
                value={jobType}
                onChange={e => setJobType(e.target.value as any)}
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              >
                {JOB_TYPES.map(item => (
                  <option key={item.value} value={item.value}>{item.label}</option>
                ))}
              </select>
            </label>
            <label className="space-y-2 text-sm text-gray-700">
              <span>Experience Level</span>
              <select
                value={experienceLevel}
                onChange={e => setExperienceLevel(e.target.value as any)}
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              >
                {EXPERIENCE_LEVELS.map(item => (
                  <option key={item.value} value={item.value}>{item.label}</option>
                ))}
              </select>
            </label>
            <label className="space-y-2 text-sm text-gray-700">
              <span>Featured</span>
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={e => setIsFeatured(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-600">Highlight this job</span>
              </div>
            </label>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <label className="space-y-2 text-sm text-gray-700">
              <span>Salary Min</span>
              <input
                value={salaryMin}
                onChange={e => setSalaryMin(e.target.value)}
                type="number"
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                placeholder="300000"
              />
            </label>
            <label className="space-y-2 text-sm text-gray-700">
              <span>Salary Max</span>
              <input
                value={salaryMax}
                onChange={e => setSalaryMax(e.target.value)}
                type="number"
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                placeholder="600000"
              />
            </label>
          </div>

          <label className="space-y-2 text-sm text-gray-700">
            <span>Job Description</span>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              rows={6}
              className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              required
            />
          </label>

          <label className="space-y-2 text-sm text-gray-700">
            <span>Requirements</span>
            <textarea
              value={requirements}
              onChange={e => setRequirements(e.target.value)}
              rows={4}
              className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              required
            />
          </label>

          {statusMessage && (
            <div className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700">
              {statusMessage}
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => navigate(profile?.role === 'admin' ? 'admin-dashboard' : 'employer-dashboard')}
              className="inline-flex items-center justify-center rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
            >
              {submitting ? 'Posting job…' : 'Post Job'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
