import { useState } from 'react';
import { LogOut, FileText, User, Clock, CheckCircle, XCircle, AlertCircle, PlusCircle, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Application } from '../../types';

export const CandidateDashboard = () => {
  const { user, logout, navigateTo } = useApp();

  const [applications] = useState<Application[]>([
    {
      id: '1',
      candidateId: '1',
      candidateName: user?.fullName || 'Abdul',
      email: user?.email || 'john@example.com',
      phone: '+1234567890',
      position: 'Full Stack Developer',
      experience: '3-5',
      education: "Bachelor's in Computer Science",
      resume: 'https://example.com/resume.pdf',
      coverLetter: 'I am excited to apply...',
      linkedin: 'https://linkedin.com/in/johndoe',
      portfolio: 'https://github.com/johndoe',
      status: 'reviewing',
      appliedAt: '2024-01-15',
      updatedAt: '2024-01-20',
    },
    {
      id: '2',
      candidateId: '1',
      candidateName: user?.fullName || 'Rahim',
      email: user?.email || 'john@example.com',
      phone: '+1234567890',
      position: 'Frontend Developer',
      experience: '3-5',
      education: "Bachelor's in Computer Science",
      resume: 'https://example.com/resume.pdf',
      coverLetter: 'I am passionate about...',
      status: 'shortlisted',
      appliedAt: '2024-01-10',
      updatedAt: '2024-01-18',
    },
  ]);

  const getStatusColor = (status: Application['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'reviewing':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'shortlisted':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'accepted':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: Application['status']) => {
    switch (status) {
      case 'pending':
        return <Clock size={18} />;
      case 'reviewing':
        return <AlertCircle size={18} />;
      case 'shortlisted':
        return <CheckCircle size={18} />;
      case 'rejected':
        return <XCircle size={18} />;
      case 'accepted':
        return <CheckCircle size={18} />;
      default:
        return <Clock size={18} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-violet-50">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 backdrop-blur-sm bg-white/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-[#A78BFA] to-[#818CF8] rounded-lg flex items-center justify-center shadow-sm">
  <span className="text-white text-2xl font-extrabold tracking-tighter">V</span>
</div>
              <span className="text-xl font-bold bg-gradient-to-r from-violet-600 to-pink-600 bg-clip-text text-transparent">
                VERIDIA.IO
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-violet-600">Welcome, <span className="font-semibold">{user?.fullName}</span></span>
              <button
                onClick={logout}
                className="flex items-center gap-2 text-violet-600 hover:text-gray-900 transition-colors"
              >
                <LogOut size={20} />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-violet-900 mb-2">My Dashboard</h1>
          <p className="text-gray-600">Track your applications and manage your profile</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 border border-blue-100">
            <div className="flex items-center justify-between mb-2">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <FileText className="text-blue-600" size={24} />
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{applications.length}</div>
            <div className="text-sm text-gray-600">Total Applications</div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border border-green-100">
            <div className="flex items-center justify-between mb-2">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="text-violet-600" size={24} />
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {applications.filter((a) => a.status === 'shortlisted' || a.status === 'accepted').length}
            </div>
            <div className="text-sm text-violet-600">Shortlisted</div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border border-yellow-100">
            <div className="flex items-center justify-between mb-2">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Clock className="text-yellow-600" size={24} />
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {applications.filter((a) => a.status === 'pending' || a.status === 'reviewing').length}
            </div>
            <div className="text-sm text-violet-600">In Review</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-900">My Applications</h2>
            <button
              onClick={() => navigateTo('application-form')}
              className="flex items-center gap-2 bg-violet-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-violet-700 transition-colors shadow-md hover:shadow-lg"
            >
              <PlusCircle size={20} />
              New Application
            </button>
          </div>

          <div className="divide-y divide-gray-200">
            {applications.length === 0 ? (
              <div className="p-12 text-center">
                <FileText className="mx-auto text-gray-400 mb-4" size={48} />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Applications Yet</h3>
                <p className="text-gray-600 mb-6">Start your journey by submitting your first application</p>
                <button
                  onClick={() => navigateTo('application-form')}
                  className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  <PlusCircle size={20} />
                  Submit Application
                </button>
              </div>
            ) : (
              applications.map((app) => (
                <div key={app.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-violet-100 to-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Briefcase className="text-violet-600" size={24} />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-900 mb-1">{app.position}</h3>
                          <p className="text-sm text-gray-600">Applied on {new Date(app.appliedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-3">
                        <span className="text-xs px-3 py-1 bg-gray-100 text-gray-700 rounded-full border border-gray-200">
                          {app.experience} years
                        </span>
                        <span className="text-xs px-3 py-1 bg-gray-100 text-gray-700 rounded-full border border-gray-200">
                          {app.education}
                        </span>
                      </div>

                      <p className="text-sm text-gray-600">
                        Last updated: {new Date(app.updatedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-3">
                      <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border ${getStatusColor(app.status)}`}>
                        {getStatusIcon(app.status)}
                        {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                      </span>
                      <button className="text-sm text-blue-600 hover:text-pink-700 font-medium">
                        View Details →
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="mt-8 bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          <div className="flex items-center gap-3 mb-6">
            <User className="text-pink-600" size={28} />
            <h2 className="text-xl font-bold text-gray-900">Profile Information</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                value={user?.fullName}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={user?.email}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
                readOnly
              />
            </div>
          </div>

          <button className="mt-6 bg-violet-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-violet-700 transition-colors">
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
};

function Briefcase({ className, size }: { className?: string; size: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
    </svg>
  );
}
