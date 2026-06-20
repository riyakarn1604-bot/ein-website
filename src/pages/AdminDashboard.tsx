import React, { useState } from 'react';
import { 
  FileText, DollarSign, Clock, Search, Filter, 
  MoreVertical, CheckCircle, XCircle, AlertCircle, Eye
} from 'lucide-react';
import { MOCK_APPLICATIONS } from '../data/mockData';
import type { Application } from '../types';
import clsx from 'clsx';

const STATS = [
  { label: 'Total Applications', value: '2,451', icon: FileText, color: 'text-blue-500', bg: 'bg-blue-100' },
  { label: 'Pending Review', value: '43', icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-100' },
  { label: 'Approved (30d)', value: '892', icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-100' },
  { label: 'Revenue (30d)', value: '$124,500', icon: DollarSign, color: 'text-brand-accent', bg: 'bg-brand-accent/20' },
];

const AdminDashboard: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [applications] = useState<Application[]>(MOCK_APPLICATIONS);

  const filteredApps = applications.filter(app => {
    const matchesSearch = 
      app.applicantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.businessName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: Application['status']) => {
    const styles = {
      approved: 'bg-green-100 text-green-700',
      pending: 'bg-yellow-100 text-yellow-700',
      processing: 'bg-blue-100 text-blue-700',
      rejected: 'bg-red-100 text-red-700'
    };
    const icons = {
      approved: CheckCircle,
      pending: AlertCircle,
      processing: Clock,
      rejected: XCircle
    };
    const Icon = icons[status];
    return (
      <span className={clsx('inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold capitalize', styles[status])}>
        <Icon className="w-3.5 h-3.5" />
        {status}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-brand-navy">Overview Dashboard</h1>
            <p className="text-gray-500 text-sm">Manage EIN applications and monitor revenue</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="btn-outline text-sm px-4 py-2 bg-white">Export CSV</button>
            <button className="btn-primary text-sm px-4 py-2">Generate Report</button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {STATS.map(stat => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="bg-white rounded-2xl p-5 border border-border shadow-soft">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <MoreVertical className="w-5 h-5 text-gray-400 cursor-pointer hover:text-brand-navy transition-colors" />
                </div>
                <div className="text-2xl font-bold text-brand-navy mb-1">{stat.value}</div>
                <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Applications Table Area */}
        <div className="bg-white rounded-3xl border border-border shadow-soft overflow-hidden">
          {/* Toolbar */}
          <div className="p-5 border-b border-border flex flex-col sm:flex-row items-center gap-4 justify-between bg-brand-bg/50">
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-brand-navy text-lg">Recent Applications</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-semibold">{filteredApps.length} total</span>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
              {/* Search */}
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search by name, ID..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-xl border border-border bg-white text-sm focus:outline-none focus:border-brand-primary transition-colors"
                />
              </div>
              
              {/* Filter */}
              <div className="relative w-full sm:w-auto">
                <select 
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full sm:w-auto appearance-none pl-4 pr-10 py-2 rounded-xl border border-border bg-white text-sm font-medium text-gray-700 focus:outline-none focus:border-brand-primary transition-colors cursor-pointer"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending Review</option>
                  <option value="processing">Processing</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
                <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/50 border-b border-border">
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Application</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Business Details</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Plan & Amount</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredApps.map((app) => (
                  <tr key={app.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold text-sm">
                          {app.applicantName.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold text-brand-navy text-sm">{app.applicantName}</div>
                          <div className="text-gray-500 text-xs font-mono">{app.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm font-medium text-brand-navy">{app.businessName}</div>
                      <div className="text-xs text-gray-500">{app.businessType} · {app.country}</div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm font-medium text-brand-navy capitalize">{app.plan}</div>
                      <div className="text-xs text-gray-500">${app.amount}</div>
                    </td>
                    <td className="p-4">
                      {getStatusBadge(app.status)}
                    </td>
                    <td className="p-4 text-sm text-gray-500">
                      {new Date(app.submittedAt).toLocaleDateString()}
                    </td>
                    <td className="p-4 text-right">
                      <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-brand-primary transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-brand-navy transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {filteredApps.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                  <Search className="w-6 h-6 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-brand-navy mb-1">No applications found</h3>
                <p className="text-gray-500 text-sm">Try adjusting your search or filters.</p>
              </div>
            )}
          </div>
          
          {/* Pagination */}
          <div className="p-4 border-t border-border flex items-center justify-between text-sm text-gray-500">
            <span>Showing 1 to {filteredApps.length} of {filteredApps.length} entries</span>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1 rounded-lg border border-border hover:bg-gray-50 disabled:opacity-50" disabled>Prev</button>
              <button className="px-3 py-1 rounded-lg border border-border bg-brand-primary text-white font-medium">1</button>
              <button className="px-3 py-1 rounded-lg border border-border hover:bg-gray-50 disabled:opacity-50" disabled>Next</button>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default AdminDashboard;
