import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle2, 
  Target,
  ArrowRight
} from 'lucide-react';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';
import { Radar } from 'react-chartjs-2';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

const MyPerformance = () => {
  const radarData = {
    labels: ['Math', 'Science', 'English', 'History', 'Geography', 'CS'],
    datasets: [{
      label: 'Performance Mix',
      data: [85, 72, 90, 65, 80, 95],
      backgroundColor: 'rgba(59, 130, 246, 0.2)',
      borderColor: '#3b82f6',
      borderWidth: 2,
      pointBackgroundColor: '#3b82f6',
    }]
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-poppins text-gray-900">Academic Progress</h1>
        <p className="text-gray-500 mt-1">Detailed analysis of your learning outcomes</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl card-shadow border border-gray-50 flex items-center gap-6">
          <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-500">
            <CheckCircle2 size={32} />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase">Strong Areas</p>
            <h3 className="text-xl font-bold text-gray-900">Computer Science</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl card-shadow border border-gray-50 flex items-center gap-6">
          <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500">
            <AlertCircle size={32} />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase">Needs Focus</p>
            <h3 className="text-xl font-bold text-gray-900">History</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl card-shadow border border-gray-50 flex items-center gap-6">
          <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-500">
            <TrendingUp size={32} />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase">Growth Rate</p>
            <h3 className="text-xl font-bold text-gray-900">+5.2% Overall</h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl card-shadow border border-gray-50">
          <h3 className="text-xl font-bold font-poppins mb-8">Skill Proficiency Radar</h3>
          <div className="h-[400px]">
            <Radar data={radarData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl card-shadow border border-gray-50 space-y-6">
          <h3 className="text-xl font-bold font-poppins mb-2 text-gray-900">Subject Breakdown</h3>
          {[
            { subject: 'Computer Science', val: 95, color: 'bg-emerald-500' },
            { subject: 'English', val: 90, color: 'bg-blue-500' },
            { subject: 'Mathematics', val: 85, color: 'bg-indigo-500' },
            { subject: 'Geography', val: 80, color: 'bg-purple-500' },
            { subject: 'Science', val: 72, color: 'bg-yellow-500' },
            { subject: 'History', val: 65, color: 'bg-red-500' },
          ].map((item, idx) => (
            <div key={idx} className="space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-gray-700">{item.subject}</span>
                <span className="text-gray-900">{item.val}%</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full ${item.color} transition-all duration-1000`} style={{ width: `${item.val}%` }}></div>
              </div>
            </div>
          ))}
          
          <button className="w-full mt-4 flex items-center justify-center gap-2 py-4 bg-gray-50 rounded-2xl text-primary-light font-bold hover:bg-blue-50 transition-colors">
            Download Detailed Transcript <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MyPerformance;
