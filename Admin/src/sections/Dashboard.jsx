import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FiBell,
  FiMail,
  FiUsers,
  FiBarChart2,
  FiLogOut,
  FiCalendar,
  FiFileText,
  FiActivity
} from "react-icons/fi";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend
} from "recharts";
import "./AdminDashboard.css";

const TechstrikeAdminDashboard = () => {
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [stats, setStats] = useState({ events: 0, applications: 0, messages: 0, members: 45 });

  // Mock data for chart - in real app, fetch from monthly analytics API
  const chartData = [
    { name: "Jan", Events: 4, Applications: 10 },
    { name: "Feb", Events: 3, Applications: 15 },
    { name: "Mar", Events: 6, Applications: 8 },
    { name: "Apr", Events: 2, Applications: 20 },
    { name: "May", Events: 5, Applications: 12 },
    { name: "Jun", Events: 8, Applications: 25 },
  ];

  useEffect(() => {
    // Fetch dashboard stats from backend
    const fetchStats = async () => {
      try {
        const fetchJson = async (url) => {
          try {
            const res = await fetch(url);
            if (!res.ok) {
              console.error(`Fetch failed for ${url}: ${res.status} ${res.statusText}`);
              return { success: false };
            }
            return await res.json();
          } catch (e) {
            console.error(`Network error fetching ${url}:`, e);
            return { success: false };
          }
        };

        const eventsData = await fetchJson("http://localhost:5000/api/events");
        const appsData = await fetchJson("http://localhost:5000/api/applications");
        const msgsData = await fetchJson("http://localhost:5000/api/messages");

        setStats({
          events: eventsData.success && eventsData.data ? eventsData.data.length : 0,
          applications: appsData.success && appsData.data ? appsData.data.filter(a => a.status === 'pending').length : 0,
          messages: msgsData.success && msgsData.data ? msgsData.data.filter(m => !m.read).length : 0,
          members: 124 // Static for now
        });
      } catch (error) {
        console.error("Error fetching stats", error);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b132b] text-white p-8 overflow-y-auto">
      {/* Header */}
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex justify-between items-center mb-10 pb-6 border-b border-[#3a506b]"
      >
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
            Techstrike Admin Panel
          </h1>
          <p className="text-gray-400 text-sm mt-1">Welcome back, Admin</p>
        </div>

        <div className="flex gap-4">
          <button
            className="p-3 rounded-full bg-[#1c2541] hover:bg-[#3a506b] transition text-cyan-400 border border-[#3a506b] relative"
            onClick={() => setIsNotifOpen(true)}
          >
            <FiBell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          </button>
          <button className="flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-red-900/80 to-red-700/80 hover:from-red-800 hover:to-red-600 border border-red-500/30 transition shadow-lg shadow-red-900/20">
            <FiLogOut /> Logout
          </button>
        </div>
      </motion.header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { title: "Total Events", value: stats.events, icon: FiCalendar, color: "text-blue-400", bg: "bg-blue-900/20", border: "border-blue-500/30" },
          { title: "Pending Applications", value: stats.applications, icon: FiFileText, color: "text-amber-400", bg: "bg-amber-900/20", border: "border-amber-500/30" },
          { title: "Unread Messages", value: stats.messages, icon: FiMail, color: "text-purple-400", bg: "bg-purple-900/20", border: "border-purple-500/30" },
          { title: "Active Members", value: stats.members, icon: FiUsers, color: "text-emerald-400", bg: "bg-emerald-900/20", border: "border-emerald-500/30" },
        ].map((stat, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.02 }}
            className={`p-6 rounded-2xl border ${stat.border} ${stat.bg} backdrop-blur-sm`}
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-400 text-sm mb-1">{stat.title}</p>
                <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
              </div>
              <div className={`p-3 rounded-xl bg-[#0b132b] ${stat.color}`}>
                <stat.icon size={24} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-[#1c2541] p-6 rounded-2xl border border-[#3a506b] shadow-xl">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <FiActivity className="text-cyan-400" /> Club Activity
            </h2>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#3a506b" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" axisLine={false} tickLine={false} />
                <YAxis stroke="#94a3b8" axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0b132b', borderColor: '#3a506b', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Legend />
                <Bar dataKey="Events" fill="#22d3ee" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Applications" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Actions / Quick Access */}
        <div className="bg-[#1c2541] p-6 rounded-2xl border border-[#3a506b] shadow-xl">
          <h2 className="text-xl font-bold text-white mb-6">Quick Actions</h2>
          <div className="space-y-4">
            <button className="w-full p-4 rounded-xl bg-[#0b132b] border border-[#3a506b] hover:border-cyan-500/50 hover:bg-[#0b132b]/80 transition flex items-center gap-4 group">
              <div className="p-3 rounded-lg bg-blue-900/30 text-blue-400 group-hover:bg-blue-900/50">
                <FiCalendar size={20} />
              </div>
              <div className="text-left">
                <h4 className="font-semibold text-gray-200">Create Event</h4>
                <p className="text-xs text-gray-500">Schedule a new club event</p>
              </div>
            </button>
            <button className="w-full p-4 rounded-xl bg-[#0b132b] border border-[#3a506b] hover:border-cyan-500/50 hover:bg-[#0b132b]/80 transition flex items-center gap-4 group">
              <div className="p-3 rounded-lg bg-emerald-900/30 text-emerald-400 group-hover:bg-emerald-900/50">
                <FiUsers size={20} />
              </div>
              <div className="text-left">
                <h4 className="font-semibold text-gray-200">Manage Users</h4>
                <p className="text-xs text-gray-500">View and edit member list</p>
              </div>
            </button>
            <button className="w-full p-4 rounded-xl bg-[#0b132b] border border-[#3a506b] hover:border-cyan-500/50 hover:bg-[#0b132b]/80 transition flex items-center gap-4 group">
              <div className="p-3 rounded-lg bg-purple-900/30 text-purple-400 group-hover:bg-purple-900/50">
                <FiMail size={20} />
              </div>
              <div className="text-left">
                <h4 className="font-semibold text-gray-200">Send Announcement</h4>
                <p className="text-xs text-gray-500">Notify all club members</p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Notification Drawer (Simplified for generic usage) */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: isNotifOpen ? 0 : "100%" }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="fixed top-0 right-0 h-full w-80 bg-[#1c2541] shadow-2xl border-l border-[#3a506b] z-50 p-6"
      >
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-xl font-bold text-white">Notifications</h3>
          <button onClick={() => setIsNotifOpen(false)} className="text-gray-400 hover:text-white">✕</button>
        </div>
        <ul className="space-y-4">
          <li className="p-3 rounded-lg bg-[#0b132b] border border-[#3a506b]">
            <p className="text-sm text-gray-300">New application from <span className="text-cyan-400">John Doe</span></p>
            <span className="text-xs text-gray-500">2 mins ago</span>
          </li>
          <li className="p-3 rounded-lg bg-[#0b132b] border border-[#3a506b]">
            <p className="text-sm text-gray-300">System update completed successfully</p>
            <span className="text-xs text-gray-500">1 hour ago</span>
          </li>
        </ul>
      </motion.div>
    </div>
  );
};

export default TechstrikeAdminDashboard;
