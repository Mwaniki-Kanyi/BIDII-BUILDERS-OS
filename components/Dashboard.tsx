import React from 'react';
import { Project, ProjectStatus } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

// --- Reusable Card Component ---
interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => (
  <div className={`bg-gray-800/30 backdrop-blur-sm border border-cyan-400/20 rounded-xl p-4 sm:p-6 shadow-lg shadow-cyan-900/10 ${className}`}>
    {children}
  </div>
);

// --- KPI Card ---
interface KpiCardProps {
    title: string;
    value: string;
    change?: string;
    changeType?: 'increase' | 'decrease';
}

const KpiCard: React.FC<KpiCardProps> = ({ title, value, change, changeType }) => (
    <Card>
        <h3 className="text-sm sm:text-base font-medium text-gray-400">{title}</h3>
        <p className="text-2xl sm:text-3xl font-orbitron text-white mt-2">{value}</p>
        {change && (
            <div className={`mt-2 text-xs flex items-center ${changeType === 'increase' ? 'text-green-400' : 'text-red-400'}`}>
                {changeType === 'increase' ? '▲' : '▼'} {change}
            </div>
        )}
    </Card>
);

// --- Charts ---
const ProjectStatusChart: React.FC<{ projects: Project[] }> = ({ projects }) => {
    const statusCounts = projects.reduce((acc, project) => {
        acc[project.status] = (acc[project.status] || 0) + 1;
        return acc;
    }, {} as Record<ProjectStatus, number>);

    const data = Object.entries(statusCounts).map(([name, value]) => ({ name, value }));
    const COLORS = ['#eab308', '#3b82f6', '#a855f7', '#06b6d4', '#22c55e', '#6366f1', '#10b981'];
    
    return (
        <ResponsiveContainer width="100%" height={300}>
            <PieChart>
                <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    // Fix: Added a guard for the 'percent' property which can be undefined.
                    label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                >
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip
                    contentStyle={{
                        backgroundColor: 'rgba(31, 41, 55, 0.8)',
                        borderColor: '#06b6d4',
                        borderRadius: '0.5rem',
                    }}
                />
            </PieChart>
        </ResponsiveContainer>
    );
};


const RevenueChart: React.FC<{ projects: Project[] }> = ({ projects }) => {
    const monthlyData = projects
        .filter(p => p.status === ProjectStatus.Paid && p.completionDate)
        .reduce((acc, project) => {
            const month = new Date(project.completionDate!).toLocaleString('default', { month: 'short' });
            acc[month] = (acc[month] || 0) + (project.actualCost || 0);
            return acc;
        }, {} as Record<string, number>);

    const data = Object.entries(monthlyData).map(([name, revenue]) => ({ name, revenue: revenue / 1000 }));
    
    return (
        <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
                <XAxis dataKey="name" stroke="#a0aec0" />
                <YAxis stroke="#a0aec0" unit="k" />
                <Tooltip
                  cursor={{ fill: 'rgba(6, 182, 212, 0.1)' }}
                  contentStyle={{
                      backgroundColor: 'rgba(31, 41, 55, 0.8)',
                      borderColor: '#06b6d4',
                      borderRadius: '0.5rem',
                  }}
                />
                <Legend />
                <Bar dataKey="revenue" fill="#2dd4bf" name="Revenue (in $k)"/>
            </BarChart>
        </ResponsiveContainer>
    );
};


// --- Main Dashboard Component ---
interface DashboardProps {
    projects: Project[];
}
const Dashboard: React.FC<DashboardProps> = ({ projects }) => {
  const activeJobs = projects.filter(p => p.status === ProjectStatus.InProgress).length;
  const pendingEstimates = projects.filter(p => p.status === ProjectStatus.Estimate).length;
  const totalRevenue = projects
    .filter(p => p.status === ProjectStatus.Paid)
    .reduce((sum, p) => sum + (p.actualCost || 0), 0);
  const scheduledJobs = projects.filter(p => p.status === ProjectStatus.Scheduled).length;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-orbitron text-cyan-300">Dashboard</h1>
        <p className="text-gray-400">Welcome back, manager. Here's your project overview.</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard title="Active Jobs" value={activeJobs.toString()} change="+1 this week" changeType="increase" />
        <KpiCard title="Pending Estimates" value={pendingEstimates.toString()} change="-2 this week" changeType="decrease" />
        <KpiCard title="Total Revenue (YTD)" value={`$${(totalRevenue / 1000).toFixed(1)}k`} />
        <KpiCard title="Scheduled Jobs" value={scheduledJobs.toString()} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
              <h2 className="text-xl font-semibold mb-4 text-white">Project Status Overview</h2>
              <ProjectStatusChart projects={projects} />
          </Card>
          <Card>
              <h2 className="text-xl font-semibold mb-4 text-white">Monthly Revenue</h2>
              <RevenueChart projects={projects}/>
          </Card>
      </div>
    </div>
  );
};

export default Dashboard;