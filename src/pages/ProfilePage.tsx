import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { PageView } from '../types';
import { User, Shield, CreditCard, Settings, LogOut, CheckCircle2, Sparkles, Edit3, X, Check } from 'lucide-react';

interface ProfilePageProps {
  onNavigate: (page: PageView) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ onNavigate }) => {
  const { user, logout, updateProfile } = useAuth();
  const [activeTab, setActiveTab] = useState<'details' | 'security' | 'plan' | 'preferences'>('details');

  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || 'Alex Johnson');
  const [editEmail, setEditEmail] = useState(user?.email || 'alex.johnson@corporate.com');
  const [editPhone, setEditPhone] = useState(user?.phone || '+1 (555) 012-3456');
  const [editLocation, setEditLocation] = useState(user?.location || 'San Francisco, CA');

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: editName,
      email: editEmail,
      phone: editPhone,
      location: editLocation,
    });
    setIsEditing(false);
  };

  const handleLogout = () => {
    logout();
    onNavigate('landing');
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Profile Settings
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Manage your personal information, account security, and active subscriptions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Sidebar Menu (3 cols) */}
          <div className="lg:col-span-3 space-y-2">
            <button
              onClick={() => setActiveTab('details')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all ${
                activeTab === 'details'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Personal Details</span>
            </button>

            <button
              onClick={() => setActiveTab('security')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all ${
                activeTab === 'security'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>Account Security</span>
            </button>

            <button
              onClick={() => setActiveTab('plan')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all ${
                activeTab === 'plan'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              <span>Subscription Plan</span>
            </button>

            <button
              onClick={() => setActiveTab('preferences')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all ${
                activeTab === 'preferences'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>Preferences</span>
            </button>

            {/* Logout Button */}
            <div className="pt-6">
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-2xl text-xs font-bold bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Log Out</span>
              </button>
            </div>
          </div>

          {/* Main Area (9 cols) */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* User Profile Card */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div className="flex items-center gap-4">
                  {user?.avatarUrl ? (
                    <img
                      src={user.avatarUrl}
                      alt={user.name}
                      className="w-16 h-16 rounded-2xl object-cover ring-2 ring-blue-100"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xl">
                      {user?.name.charAt(0) || 'A'}
                    </div>
                  )}

                  <div>
                    <h2 className="text-xl font-bold text-slate-900">{user?.name}</h2>
                    <p className="text-xs text-slate-500 font-medium">
                      {user?.title || 'Strategic Decision Lead'} • Member since {user?.memberSince || 'Jan 2024'}
                    </p>

                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[10px] font-bold bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-md border border-blue-200">
                        PREMIUM PLAN
                      </span>
                      <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-md border border-emerald-200">
                        VERIFIED ACCOUNT
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all flex items-center gap-1.5"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{isEditing ? 'Cancel Edit' : 'Edit Profile'}</span>
                </button>
              </div>

              {/* Profile Details or Edit Form */}
              {isEditing ? (
                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">Full Name</label>
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full p-2.5 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">Email Address</label>
                      <input
                        type="email"
                        value={editEmail}
                        onChange={(e) => setEditEmail(e.target.value)}
                        className="w-full p-2.5 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">Phone Number</label>
                      <input
                        type="text"
                        value={editPhone}
                        onChange={(e) => setEditPhone(e.target.value)}
                        className="w-full p-2.5 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">Location</label>
                      <input
                        type="text"
                        value={editLocation}
                        onChange={(e) => setEditLocation(e.target.value)}
                        className="w-full p-2.5 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="submit"
                      className="bg-blue-600 text-white text-xs font-bold px-5 py-2 rounded-xl hover:bg-blue-700 transition-colors flex items-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Save Changes</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
                  <div>
                    <span className="text-slate-400 font-medium">Full Name</span>
                    <p className="text-slate-900 font-bold mt-0.5">{user?.name}</p>
                  </div>

                  <div>
                    <span className="text-slate-400 font-medium">Email Address</span>
                    <p className="text-slate-900 font-bold mt-0.5">{user?.email}</p>
                  </div>

                  <div>
                    <span className="text-slate-400 font-medium">Phone Number</span>
                    <p className="text-slate-900 font-bold mt-0.5">{user?.phone || '+1 (555) 012-3456'}</p>
                  </div>

                  <div>
                    <span className="text-slate-400 font-medium">Location</span>
                    <p className="text-slate-900 font-bold mt-0.5">{user?.location || 'San Francisco, CA'}</p>
                  </div>
                </div>
              )}

            </div>

            {/* Premium Plan Card */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Premium Plan</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Next billing date: Feb 12, 2026</p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black text-slate-900">$49</span>
                  <span className="text-xs text-slate-500 font-medium">/mo</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Unlimited AI Decision Models</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Priority 24/7 Expert Support</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Advanced Logic Visualizer</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                <button type="button" className="text-blue-600 font-bold hover:underline">
                  Change Plan
                </button>
                <button type="button" className="text-slate-400 hover:text-red-600 font-medium">
                  Cancel Subscription
                </button>
              </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-1">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">TOTAL DECISIONS</p>
                <p className="text-3xl font-extrabold text-slate-900">142</p>
                <p className="text-[11px] font-semibold text-emerald-600">+12% this month</p>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-1">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">RISK MITIGATION</p>
                <p className="text-3xl font-extrabold text-slate-900">89%</p>
                <p className="text-[11px] font-semibold text-blue-600">High confidence logic</p>
              </div>

              <div className="bg-blue-600 text-white p-6 rounded-3xl shadow-md space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-200">
                  <Sparkles className="w-4 h-4" />
                  <span>NEW FEATURE</span>
                </div>
                <p className="text-xs font-bold">Try our new Predictive Market Simulation engine.</p>
                <button type="button" className="text-xs font-bold underline text-white hover:text-blue-100">
                  Learn More
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
