import React from 'react';
import { BarChart3, Download, TrendingUp, Users, Calendar } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const ReportsPage = () => {
  const data = {
    labels: ['Mathematics', 'Science', 'English', 'History', 'Geography', 'CS'],
    datasets: [
      {
        label: 'Class Average',
        data: [65, 59, 80, 81, 56, 95],
        backgroundColor: '#667eea',
        borderRadius: 12,
      },
      {
        label: 'Target',
        data: [75, 75, 75, 75, 75, 75],
        backgroundColor: '#e2e8f0',
        borderRadius: 12,
      }
    ]
  };

  return (
    <div className="space-y-8">
       <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-poppins text-gray-900">Analytics & Reports</h1>
          <p className="text-gray-500 mt-1">Deep dive into academic trends and benchmarks</p>
        </div>
        <button className="flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-2xl font-bold hover:bg-gray-800 transition-all">
          <Download size={20} /> Export PDF
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl card-shadow border border-gray-50">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h3 className="text-xl font-bold font-poppins">Subject Performance Distribution</h3>
              <p className="text-sm text-gray-400">Comparing class averages against institutional targets</p>
            </div>
            <div className="flex gap-2">
              <span className="flex items-center gap-2 text-xs font-bold text-gray-400"><span className="w-3 h-3 rounded-full bg-blue-500"></span> Current</span>
              <span className="flex items-center gap-2 text-xs font-bold text-gray-400"><span className="w-3 h-3 rounded-full bg-gray-200"></span> Target</span>
            </div>
          </div>
          <div className="h-96">
            <Bar data={data} options={{ maintainAspectRatio: false }} />
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-8 rounded-3xl text-white shadow-xl shadow-indigo-100">
            <TrendingUp size={32} className="mb-6 opacity-80" />
            <h3 className="text-lg font-bold mb-2">Overall Growth</h3>
            <p className="text-4xl font-black mb-4">+14.2%</p>
            <p className="text-sm opacity-70">Average improvement across all subjects compared to last semester results.</p>
          </div>
          
          <div className="bg-white p-8 rounded-3xl card-shadow border border-gray-50">
            <h3 className="text-lg font-bold font-poppins mb-6">Subject Insights</h3>
            <div className="space-y-6">
              {[
                { subject: 'Computer Science', status: 'Excellent', val: 95, color: 'bg-emerald-500' },
                { subject: 'English', status: 'Above Avg', val: 80, color: 'bg-blue-500' },
                { subject: 'Mathematics', status: 'Needs Focus', val: 65, color: 'bg-orange-500' },
              ].map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm font-bold mb-2">
                    <span className="text-gray-700">{item.subject}</span>
                    <span className={item.val >= 80 ? 'text-emerald-500' : 'text-orange-500'}>{item.status}</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full ${item.color}`} style={{ width: `${item.val}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
