import React, { useState, useEffect } from 'react';
import { ClipboardCheck, Plus, History, User, BookOpen, Layers, Award } from 'lucide-react';
import api from '../api/axios';

const AssessmentsPage = () => {
  const [students, setStudents] = useState([]);
  const [assessments, setAssessments] = useState([]);
  const [formData, setFormData] = useState({
    studentId: '',
    subject: '',
    type: '',
    score: ''
  });

  const subjects = ['Mathematics', 'Science', 'English', 'History', 'Geography', 'Computer Science'];
  const types = ['Quiz', 'Test', 'Exam', 'Assignment', 'Project'];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [studentsRes, assessmentsRes] = await Promise.all([
          api.get('/students'),
          api.get('/assessments')
        ]);
        setStudents(studentsRes.data);
        setAssessments(assessmentsRes.data.reverse());
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/assessments', formData);
      setFormData({ studentId: '', subject: '', type: '', score: '' });
      const res = await api.get('/assessments');
      setAssessments(res.data.reverse());
    } catch (err) {
      alert('Failed to add assessment');
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-poppins text-gray-900">Assessments</h1>
        <p className="text-gray-500 mt-1">Record and track academic milestones</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Form Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl card-shadow border border-gray-50">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-primary-light">
                <Plus size={24} />
              </div>
              <h2 className="text-xl font-bold font-poppins">New Assessment</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                  <User size={16} /> Select Student
                </label>
                <select 
                  required
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary-light outline-none transition-all"
                  value={formData.studentId}
                  onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                >
                  <option value="">Choose a student</option>
                  {students.map(s => <option key={s.id} value={s.id}>{s.name} ({s.grade})</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                  <BookOpen size={16} /> Subject
                </label>
                <select 
                  required
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary-light outline-none transition-all"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                >
                  <option value="">Choose a subject</option>
                  {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                    <Layers size={16} /> Type
                  </label>
                  <select 
                    required
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary-light outline-none transition-all"
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  >
                    <option value="">Select Type</option>
                    {types.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                    <Award size={16} /> Score (0-100)
                  </label>
                  <input 
                    type="number"
                    required
                    min="0"
                    max="100"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary-light outline-none transition-all"
                    placeholder="85"
                    value={formData.score}
                    onChange={(e) => setFormData({ ...formData, score: e.target.value })}
                  />
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full gradient-bg text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-blue-100 hover:opacity-90 active:scale-[0.98] transition-all"
              >
                Record Achievement
              </button>
            </form>
          </div>
        </div>

        {/* List Column */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white p-8 rounded-3xl card-shadow border border-gray-50">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-500">
                <History size={24} />
              </div>
              <h2 className="text-xl font-bold font-poppins">Recent History</h2>
            </div>

            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
              {assessments.length === 0 ? (
                <div className="text-center py-20 text-gray-400">
                  <ClipboardCheck size={48} className="mx-auto mb-4 opacity-20" />
                  <p>No assessments recorded yet</p>
                </div>
              ) : (
                assessments.map((item) => {
                  const student = students.find(s => s.id == item.studentId);
                  return (
                    <div key={item.id} className="p-5 bg-gray-50 rounded-2xl border border-gray-100 flex justify-between items-center hover:bg-white hover:border-blue-100 transition-all group">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-bold text-gray-900">{student?.name || 'Unknown Student'}</span>
                          <span className="text-xs text-gray-400">•</span>
                          <span className="text-xs font-semibold text-primary-light">{item.subject}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-gray-200 text-[10px] font-bold text-gray-500 uppercase">{item.type}</span>
                          <span className="text-xs text-gray-400">{new Date(item.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-2xl font-black ${
                          item.score >= 70 ? 'text-emerald-500' : item.score >= 50 ? 'text-yellow-500' : 'text-red-500'
                        }`}>
                          {item.score}%
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssessmentsPage;
