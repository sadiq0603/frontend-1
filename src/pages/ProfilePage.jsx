import React, { useState } from 'react';
import { User, Mail, Shield, Camera, Save, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    currentPassword: '',
    newPassword: ''
  });

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-poppins text-gray-900">Your Profile</h1>
        <p className="text-gray-500 mt-1">Manage your account settings and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-3xl card-shadow border border-gray-50 text-center">
            <div className="relative inline-block mb-6">
              <div className="w-32 h-32 rounded-full bg-blue-50 flex items-center justify-center text-primary-light text-4xl font-black border-4 border-white shadow-xl">
                {user?.name?.charAt(0)}
              </div>
              <button className="absolute bottom-1 right-1 w-10 h-10 gradient-bg rounded-full border-4 border-white text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                <Camera size={18} />
              </button>
            </div>
            <h3 className="text-xl font-bold font-poppins text-gray-900">{user?.name}</h3>
            <p className="text-sm text-gray-400 capitalize mb-6">{user?.role?.toLowerCase()}</p>
            <div className="flex justify-center gap-4 py-4 border-t border-gray-50">
              <div className="text-center px-4 border-r border-gray-50">
                <p className="text-lg font-black text-gray-900">92%</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase">Avg Score</p>
              </div>
              <div className="text-center px-4">
                <p className="text-lg font-black text-gray-900">12</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase">Badges</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl card-shadow border border-gray-50">
            <h3 className="text-lg font-bold font-poppins mb-8 flex items-center gap-2">
              <Shield size={20} className="text-primary-light" /> Personal Information
            </h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                      type="text" 
                      className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary-light outline-none transition-all"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                      type="email" 
                      className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary-light outline-none transition-all"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-gray-50">
                <h3 className="text-lg font-bold font-poppins mb-6 flex items-center gap-2">
                  <Lock size={20} className="text-primary-light" /> Security
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Current Password</label>
                    <input 
                      type="password" 
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary-light outline-none transition-all"
                      placeholder="••••••••"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">New Password</label>
                    <input 
                      type="password" 
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary-light outline-none transition-all"
                      placeholder="Create new password"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button className="gradient-bg text-white px-10 py-3 rounded-2xl font-bold shadow-lg shadow-blue-100 flex items-center gap-2 hover:opacity-90 transition-all">
                  <Save size={20} /> Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
