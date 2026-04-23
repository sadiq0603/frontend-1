import React, { useState, useEffect } from 'react';
import StatCard from '../components/StatCard';
import { Target, Award, ListChecks, ArrowUpRight } from 'lucide-react';
import { 
  Chart as ChartJS, 
  RadialLinearScale, 
  PointElement, 
  LineElement, 
  Filler, 
  Tooltip, 
  Legend 
} from 'chart.js';
import { Radar } from 'react-chartjs-2';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

const StudentDashboard = () => {
  const { user } = useAuth();
  const [assessments, setAssessments] = useState([]);

  useEffect(() => {
    const fetchAssessments = async () => {
      try {
        const res = await api.get(`/assessments/student/${user.id}`);
        setAssessments(res.data.reverse());
      } catch (err) {
        console.error(err);
      }
    };
    if (user) fetchAssessments();
  }, [user]);

  const avgScore = assessments.length > 0 
    ? Math.round(assessments.reduce((acc, curr) => acc + curr.score, 0) / assessments.length)
    : 0;

  const radarData = {
    labels: ['Math', 'Science', 'English', 'History', 'Geography', 'CS'],
    datasets: [{
      label: 'Your Perfomance',
      data: [85, 72, 90, 65, 80, 95],
      backgroundColor: 'rgba(102, 126, 234, 0.2)',
      borderColor: '#667eea',
      borderWidth: 2,
      pointBackgroundColor: '#667eea',
    }]
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-poppins text-gray-900">Welcome Back, {user?.name}!</h1>
          <p className="text-gray-500 mt-1">Here's a look at your current academic standing.</p>
        </div>
        <div className="bg-emerald-50 px-6 py-3 rounded-2xl border border-emerald-100 flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white">
            <Award size={20} />
          </div>
          <div>
            <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Global Rank</p>
            <p className="text-lg font-black text-emerald-700">#12 <span className="text-xs font-normal">out of 450</span></p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Overall Average" 
          value={`${avgScore}%`} 
          icon={Target} 
          color="bg-blue-500" 
          subtitle="Top 15% of your class"
        />
        <StatCard 
          title="Completed" 
          value={assessments.length} 
          icon={ListChecks} 
          color="bg-purple-500" 
          subtitle="Assessments this term"
        />
        <StatCard 
          title="Subjects" 
          value="6" 
          icon={Award} 
          color="bg-emerald-500" 
          subtitle="Active curriculum"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 bg-white p-8 rounded-3xl card-shadow border border-gray-50">
          <h3 className="text-xl font-bold font-poppins mb-8">Performance Spectrum</h3>
          <div className="h-80 flex items-center justify-center">
            <Radar data={radarData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>

        <div className="lg:col-span-2 bg-white p-8 rounded-3xl card-shadow border border-gray-50">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold font-poppins">Recent Results</h3>
            <button className="text-blue-500 text-sm font-semibold flex items-center gap-1 hover:underline">
              View All <ArrowUpRight size={14} />
            </button>
          </div>
          <div className="space-y-4">
            {assessments.slice(0, 5).map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 group hover:bg-white hover:ring-2 hover:ring-blue-50 transition-all">
                <div className="flex items-center gap-4">
                  <div className={`w-2 h-10 rounded-full ${
                    item.score >= 70 ? 'bg-emerald-500' : item.score >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}></div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{item.subject}</p>
                    <p className="text-xs text-gray-400">{item.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-black text-gray-900">{item.score}%</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                    {item.score >= 70 ? 'Great' : item.score >= 50 ? 'Good' : 'Needs Work'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
