import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Settings as SettingsIcon,
  Lock,
  Bell,
  Database,
  Globe,
  Monitor,
  Shield,
  Save,
  Trash2,
  Camera,
  RefreshCcw
} from "lucide-react";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [isSaving, setIsSaving] = useState(false);

  const [profileData, setProfileData] = useState({
    name: "John Doe",
    email: "admin@techstrike.com",
    role: "Super Admin",
    avatar: null
  });

  const [systemSettings, setSystemSettings] = useState({
    useMockDb: false,
    analyticsEnabled: true,
    autoBackup: true,
    maintenanceMode: false
  });

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert("Settings saved successfully!");
    }, 1000);
  };

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "system", label: "System", icon: SettingsIcon },
    { id: "security", label: "Security", icon: Lock },
    { id: "notifications", label: "Notifications", icon: Bell },
  ];

  return (
    <div className="p-4 sm:p-8 bg-[#0b132b] min-h-screen text-gray-100">
      <div className="max-w-5xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-cyan-400">Settings</h1>
          <p className="text-gray-400 mt-2">Manage your account and system configuration</p>
        </header>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Tabs Sidebar */}
          <aside className="lg:w-64 flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-2 p-1 bg-[#1c2541] rounded-xl border border-[#3a506b] sticky top-8 h-fit">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all whitespace-nowrap ${activeTab === tab.id
                      ? "bg-cyan-500/20 text-cyan-400 border-l-4 border-cyan-500"
                      : "text-gray-400 hover:bg-gray-700/30 hover:text-gray-200"
                    }`}
                >
                  <Icon size={18} />
                  <span className="font-medium text-sm sm:text-base">{tab.label}</span>
                </button>
              );
            })}
          </aside>

          {/* Main Content Area */}
          <main className="flex-1">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-[#1c2541] rounded-2xl border border-[#3a506b] shadow-xl overflow-hidden"
            >
              {/* Profile Settings */}
              {activeTab === "profile" && (
                <div className="p-6 space-y-8">
                  <div className="flex flex-col sm:flex-row items-center gap-6">
                    <div className="relative group">
                      <div className="w-24 h-24 rounded-full bg-[#0b132b] border-2 border-[#3a506b] flex items-center justify-center overflow-hidden">
                        <User size={48} className="text-gray-600" />
                      </div>
                      <button className="absolute bottom-0 right-0 p-2 bg-cyan-500 rounded-full text-white shadow-lg hover:bg-cyan-400 transition transform hover:scale-110">
                        <Camera size={16} />
                      </button>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">{profileData.name}</h3>
                      <p className="text-gray-400 text-sm">{profileData.role}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-400">Full Name</label>
                      <input
                        type="text"
                        value={profileData.name}
                        onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg bg-[#0b132b] border border-[#3a506b] focus:ring-2 focus:ring-cyan-500 outline-none transition"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-400">Email Address</label>
                      <input
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg bg-[#0b132b] border border-[#3a506b] focus:ring-2 focus:ring-cyan-500 outline-none transition"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* System Settings */}
              {activeTab === "system" && (
                <div className="p-6 space-y-6">
                  <h3 className="text-xl font-semibold flex items-center gap-2">
                    <Database size={20} className="text-cyan-400" /> Backend Configuration
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-[#0b132b] rounded-xl border border-[#3a506b]">
                      <div>
                        <p className="font-medium">Use Mock Database</p>
                        <p className="text-xs text-gray-500">Run in developer mode without MongoDB connection</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={systemSettings.useMockDb}
                          onChange={(e) => setSystemSettings({ ...systemSettings, useMockDb: e.target.checked })}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-600"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-[#0b132b] rounded-xl border border-[#3a506b]">
                      <div>
                        <p className="font-medium">Maintenance Mode</p>
                        <p className="text-xs text-gray-500">Enable site-wide maintenance screen</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={systemSettings.maintenanceMode}
                          onChange={(e) => setSystemSettings({ ...systemSettings, maintenanceMode: e.target.checked })}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-600"></div>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* Security Settings */}
              {activeTab === "security" && (
                <div className="p-6 space-y-6">
                  <h3 className="text-xl font-semibold flex items-center gap-2 text-red-400">
                    <Shield size={20} /> Authentication & Security
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-400">Current Password</label>
                      <input type="password" placeholder="••••••••" className="w-full px-4 py-2.5 rounded-lg bg-[#0b132b] border border-[#3a506b] focus:ring-2 focus:ring-red-500/50 outline-none transition" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-400">New Password</label>
                        <input type="password" placeholder="••••••••" className="w-full px-4 py-2.5 rounded-lg bg-[#0b132b] border border-[#3a506b] focus:ring-2 focus:ring-cyan-500 outline-none transition" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-400">Confirm Password</label>
                        <input type="password" placeholder="••••••••" className="w-full px-4 py-2.5 rounded-lg bg-[#0b132b] border border-[#3a506b] focus:ring-2 focus:ring-cyan-500 outline-none transition" />
                      </div>
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 bg-red-900/30 text-red-400 border border-red-500/30 rounded-lg hover:bg-red-800 transition text-sm">
                      <RefreshCcw size={16} /> Update Password
                    </button>
                  </div>
                </div>
              )}

              {/* Footer Actions */}
              <div className="p-6 bg-[#0b132b]/50 border-t border-[#3a506b] flex flex-col sm:flex-row justify-between items-center gap-4">
                <button className="flex items-center gap-2 text-red-500 hover:text-red-400 transition text-sm font-medium px-4 py-2 rounded-lg hover:bg-red-500/10">
                  <Trash2 size={18} /> Delete Account
                </button>
                <div className="flex gap-3 w-full sm:w-auto">
                  <button className="flex-1 sm:px-6 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition font-medium">Cancel</button>
                  <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="flex-1 sm:px-6 py-2 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 transition font-bold shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 min-w-[140px]"
                  >
                    {isSaving ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      <><Save size={18} /> Save Changes</>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Settings;