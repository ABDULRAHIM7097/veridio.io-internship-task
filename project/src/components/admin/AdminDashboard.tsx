import { useState } from 'react';
import { LogOut, Users, FileText, TrendingUp, Search, Filter, Mail, Phone, ExternalLink, Sparkles, CheckCircle, XCircle, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Application } from '../../types';

export const AdminDashboard = () => {
  const { user, logout } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [positionFilter, setPositionFilter] = useState<string>('all');

  const [applications, setApplications] = useState<Application[]>([
    {
      id: '1',
      candidateId: '1',
      candidateName: 'John Doe',
      email: 'john.doe@example.com',
      phone: '+1234567890',
      position: 'Full Stack Developer',
      experience: '3-5',
      education: "Bachelor's in Computer Science",
      resume: 'https://example.com/resume.pdf',
      coverLetter: 'I am excited to apply for this position...',
      linkedin: 'https://linkedin.com/in/johndoe',
      portfolio: 'https://github.com/johndoe',
      status: 'reviewing',
      appliedAt: '2024-01-15',
      updatedAt: '2024-01-20',
    },
    {
      id: '2',
      candidateId: '2',
      candidateName: 'Jane Smith',
      email: 'jane.smith@example.com',
      phone: '+1234567891',
      position: 'Frontend Developer',
      experience: '1-3',
      education: "Master's in Software Engineering",
      resume: 'https://example.com/resume2.pdf',
      coverLetter: 'I am passionate about frontend development...',
      linkedin: 'https://linkedin.com/in/janesmith',
      status: 'shortlisted',
      appliedAt: '2024-01-14',
      updatedAt: '2024-01-19',
    },
    {
      id: '3',
      candidateId: '3',
      candidateName: 'Bob Johnson',
      email: 'bob.johnson@example.com',
      phone: '+1234567892',
      position: 'Backend Developer',
      experience: '5-10',
      education: "Bachelor's in Computer Science",
      resume: 'https://example.com/resume3.pdf',
      coverLetter: 'With extensive backend experience...',
      status: 'pending',
      appliedAt: '2024-01-16',
      updatedAt: '2024-01-16',
    },
    {
      id: '4',
      candidateId: '4',
      candidateName: 'Alice Williams',
      email: 'alice.williams@example.com',
      phone: '+1234567893',
      position: 'UI/UX Designer',
      experience: '3-5',
      education: "Bachelor's in Design",
      resume: 'https://example.com/resume4.pdf',
      coverLetter: 'Design is my passion...',
      portfolio: 'https://behance.net/alicewilliams',
      status: 'accepted',
      appliedAt: '2024-01-12',
      updatedAt: '2024-01-21',
    },
    {
      id: '5',
      candidateId: '5',
      candidateName: 'Charlie Brown',
      email: 'charlie.brown@example.com',
      phone: '+1234567894',
      position: 'Full Stack Developer',
      experience: '0-1',
      education: "Bachelor's in Computer Science",
      resume: 'https://example.com/resume5.pdf',
      coverLetter: 'As a recent graduate...',
      status: 'rejected',
      appliedAt: '2024-01-13',
      updatedAt: '2024-01-18',
    },
  ]);

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.candidateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.position.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    const matchesPosition = positionFilter === 'all' || app.position === positionFilter;

    return matchesSearch && matchesStatus && matchesPosition;
  });

  const handleStatusChange = (appId: string, newStatus: Application['status']) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === appId
          ? { ...app, status: newStatus, updatedAt: new Date().toISOString().split('T')[0] }
          : app
      )
    );
  };

  const stats = {
    total: applications.length,
    pending: applications.filter((a) => a.status === 'pending').length,
    reviewing: applications.filter((a) => a.status === 'reviewing').length,
    shortlisted: applications.filter((a) => a.status === 'shortlisted').length,
    accepted: applications.filter((a) => a.status === 'accepted').length,
    rejected: applications.filter((a) => a.status === 'rejected').length,
  };

  const getStatusColor = (status: Application['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'reviewing':
        return 'bg-blue-100 text-blue-800';
      case 'shortlisted':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'accepted':
        return 'bg-emerald-100 text-emerald-800';
      default:
        return 'bg-gray-100 text-gray-800';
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
                VERIDIA.IO Admin
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-violet-600">
                <span className="font-semibold">{user?.fullName}</span> (Admin)
              </span>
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
          <h1 className="text-3xl font-bold text-violet-900 mb-2">HR Dashboard</h1>
          <p className="text-gray-600">Manage and review all applications</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-md p-4 border border-gray-200">
            <div className="flex items-center gap-2 mb-2">
              <Users className="text-gray-600" size={20} />
              <span className="text-sm text-gray-600">Total</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-4 border border-violet-200">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="text-pink-600" size={20} />
              <span className="text-sm text-gray-600">Pending</span>
            </div>
            <div className="text-2xl font-bold text-pink-600">{stats.pending}</div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-4 border border-violet-200">
            <div className="flex items-center gap-2 mb-2">
              <FileText className="text-violet-600" size={20} />
              <span className="text-sm text-gray-600">Reviewing</span>
            </div>
            <div className="text-2xl font-bold text-violet-600">{stats.reviewing}</div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-4 border border-violet-200">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="text-violet-600" size={20} />
              <span className="text-sm text-gray-600">Shortlisted</span>
            </div>
            <div className="text-2xl font-bold text-violet-600">{stats.shortlisted}</div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-4 border border-emerald-200">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="text-emerald-600" size={20} />
              <span className="text-sm text-gray-600">Accepted</span>
            </div>
            <div className="text-2xl font-bold text-emerald-600">{stats.accepted}</div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-4 border border-red-200">
            <div className="flex items-center gap-2 mb-2">
              <XCircle className="text-red-600" size={20} />
              <span className="text-sm text-gray-600">Rejected</span>
            </div>
            <div className="text-2xl font-bold text-pink-600">{stats.rejected}</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Applications</h2>

            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search by name, email, or position..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all"
                />
              </div>

              <div className="flex gap-3">
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all appearance-none bg-white"
                  >
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="reviewing">Reviewing</option>
                    <option value="shortlisted">Shortlisted</option>
                    <option value="accepted">Accepted</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>

                <select
                  value={positionFilter}
                  onChange={(e) => setPositionFilter(e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all appearance-none bg-white"
                >
                  <option value="all">All Positions</option>
                  <option value="Frontend Developer">Frontend Developer</option>
                  <option value="Backend Developer">Backend Developer</option>
                  <option value="Full Stack Developer">Full Stack Developer</option>
                  <option value="UI/UX Designer">UI/UX Designer</option>
                </select>
              </div>
            </div>

            <div className="mt-4 text-sm text-violet-600">
              Showing {filteredApplications.length} of {applications.length} applications
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-violet-700 uppercase tracking-wider">
                    Candidate
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Position
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Experience
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Applied
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredApplications.map((app) => (
                  <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-semibold text-gray-900">{app.candidateName}</div>
                        <div className="flex items-center gap-3 mt-1">
                          <a
                            href={`mailto:${app.email}`}
                            className="flex items-center gap-1 text-sm text-gray-600 hover:text-blue-600 transition-colors"
                          >
                            <Mail size={14} />
                            {app.email}
                          </a>
                          <a
                            href={`tel:${app.phone}`}
                            className="flex items-center gap-1 text-sm text-gray-600 hover:text-blue-600 transition-colors"
                          >
                            <Phone size={14} />
                            {app.phone}
                          </a>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">{app.position}</div>
                      <div className="text-sm text-gray-600">{app.education}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-900">{app.experience} years</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        {new Date(app.appliedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </div>
                      <div className="text-xs text-gray-500">
                        Updated: {new Date(app.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={app.status}
                        onChange={(e) => handleStatusChange(app.id, e.target.value as Application['status'])}
                        className={`text-sm px-3 py-1 rounded-full font-semibold border outline-none ${getStatusColor(app.status)}`}
                      >
                        <option value="pending">Pending</option>
                        <option value="reviewing">Reviewing</option>
                        <option value="shortlisted">Shortlisted</option>
                        <option value="accepted">Accepted</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        {app.resume && (
                          <a
                            href={app.resume}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-violet-700"
                            title="View Resume"
                          >
                            <ExternalLink size={18} />
                          </a>
                        )}
                        {app.linkedin && (
                          <a
                            href={app.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-violet-700"
                            title="LinkedIn"
                          >
                            <ExternalLink size={18} />
                          </a>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredApplications.length === 0 && (
              <div className="p-12 text-center">
                <FileText className="mx-auto text-gray-400 mb-4" size={48} />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Applications Found</h3>
                <p className="text-gray-600">Try adjusting your filters or search query</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
