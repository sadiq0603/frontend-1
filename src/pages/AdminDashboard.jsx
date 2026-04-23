import React, { useState, useEffect } from 'react';
import StatCard from '../components/StatCard';
import { Users, ClipboardCheck, TrendingUp, MoreVertical, Calendar } from 'lucide-react';
import { 
  Chart as ChartJS, 
  ArcElement, 
  Tooltip, 
  Legend, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title 
} from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import api from '../api/axios';

ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalStudents: 0, totalAssessments: 0 });
  const [recentStudents, setRecentStudents] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const statsRes = await api.get('/reports/stats');
        setStats(statsRes.data);
        const studentsRes = await api.get('/students');
        setRecentStudents(studentsRes.data.slice(-5).reverse());
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const doughnutData = {
    labels: ['Excellent', 'Average', 'Needs Improvement'],
    datasets: [{
      data: [45, 35, 20],
      backgroundColor: ['#22c55e', '#eab308', '#ef4444'],
      borderWidth: 0,
      hoverOffset: 10
    }]
  };

  const barData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Assessments',
      data: [12, 19, 3, 5, 2, 3, 7],
      backgroundColor: '#667eea',
      borderRadius: 8,
    }]
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-poppins text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-500 mt-1">Overview of the system performance</p>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-gray-100 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
            <Calendar size={18} /> Last 30 Days
          </button>
          <button className="gradient-bg text-white px-6 py-2 rounded-xl font-semibold shadow-lg shadow-blue-100 hover:opacity-90 transition-all">
            Generate Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Students" 
          value={stats.totalStudents} 
          icon={Users} 
          color="bg-blue-500" 
          subtitle="+12% from last month"
        />
        <StatCard 
          title="Total Assessments" 
          value={stats.totalAssessments} 
          icon={ClipboardCheck} 
          color="bg-purple-500" 
          subtitle="24 pending review"
        />
        <StatCard 
          title="Avg. Performance" 
          value="78%" 
          icon={TrendingUp} 
          color="bg-emerald-500" 
          subtitle="Stable trend"
        />
        <StatCard 
          title="Active Sessions" 
          value="156" 
          icon={Users} 
          color="bg-orange-500" 
          subtitle="Across all grades"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl card-shadow border border-gray-50">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold font-poppins">Recent Submissions</h3>
            <button className="text-gray-400 hover:text-gray-600"><MoreVertical size={20} /></button>
          </div>
          <div className="h-64">
            <Bar data={barData} options={{ maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl card-shadow border border-gray-50 flex flex-col items-center">
          <h3 className="text-xl font-bold font-poppins mb-8 self-start">Performance Mix</h3>
          <div className="h-64 w-full">
            <Doughnut data={doughnutData} options={{ maintainAspectRatio: false, cutout: '75%' }} />
          </div>
          <div className="flex gap-4 mt-6 text-xs font-medium uppercase tracking-wider text-gray-500">
            <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Excellent</div>
            <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-yellow-500"></span> Average</div>
            <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-red-500"></span> Needs Imp.</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl card-shadow border border-gray-50 overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex justify-between items-center">
          <h3 className="text-xl font-bold font-poppins">Newly Enrolled Students</h3>
          <button className="text-primary-light font-semibold text-sm hover:underline">View All</button>
        </div>
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-8 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Student</th>
              <th className="px-8 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Grade</th>
              <th className="px-8 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
              <th className="px-8 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Join Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {recentStudents.map((student) => (
              <tr key={student.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-8 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-primary-light font-bold">
                      {student.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{student.name}</p>
                      <p className="text-xs text-gray-500">{student.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-4 text-sm text-gray-600">{student.grade}</td>
                <td className="px-8 py-4">
                  <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-xs font-bold">Active</span>
                </td>
                <td className="px-8 py-4 text-sm text-gray-500">
                  {new Date(student.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
