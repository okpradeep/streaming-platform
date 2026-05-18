import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Users, Film, Activity, Plus } from "lucide-react";

export default function Admin() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-premium-dark pt-24 pb-20 px-4 md:px-8 lg:px-12">
      <h1 className="text-3xl md:text-4xl font-bold font-display text-white mb-8">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="card-glass p-6 flex items-center gap-4">
          <div className="bg-primary/20 p-4 rounded-xl text-primary">
            <Film className="w-8 h-8" />
          </div>
          <div>
            <p className="text-slate-400 text-sm">Total Content</p>
            <h3 className="text-2xl font-bold text-white">124</h3>
          </div>
        </div>
        <div className="card-glass p-6 flex items-center gap-4">
          <div className="bg-blue-500/20 p-4 rounded-xl text-blue-500">
            <Users className="w-8 h-8" />
          </div>
          <div>
            <p className="text-slate-400 text-sm">Total Users</p>
            <h3 className="text-2xl font-bold text-white">8,432</h3>
          </div>
        </div>
        <div className="card-glass p-6 flex items-center gap-4">
          <div className="bg-green-500/20 p-4 rounded-xl text-green-500">
            <Activity className="w-8 h-8" />
          </div>
          <div>
            <p className="text-slate-400 text-sm">Active Sessions</p>
            <h3 className="text-2xl font-bold text-white">1,204</h3>
          </div>
        </div>
      </div>

      <div className="flex gap-4 border-b border-white/10 mb-8 overflow-x-auto hide-scrollbar">
        {['overview', 'movies', 'users'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 font-semibold text-sm capitalize whitespace-nowrap transition-colors ${activeTab === tab ? 'text-primary border-b-2 border-primary' : 'text-slate-400 hover:text-white'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'movies' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">Manage Content</h2>
            <button className="btn-primary py-2 text-sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Movie
            </button>
          </div>
          <div className="card-glass overflow-hidden">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-white/5 text-slate-200">
                <tr>
                  <th className="px-6 py-4 font-semibold">Title</th>
                  <th className="px-6 py-4 font-semibold">Type</th>
                  <th className="px-6 py-4 font-semibold">Release Year</th>
                  <th className="px-6 py-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-medium text-white">Inception</td>
                  <td className="px-6 py-4">Movie</td>
                  <td className="px-6 py-4">2010</td>
                  <td className="px-6 py-4 flex gap-2">
                    <button className="text-blue-400 hover:text-blue-300">Edit</button>
                    <button className="text-red-400 hover:text-red-300">Delete</button>
                  </td>
                </tr>
                {/* More rows would go here */}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      {activeTab === 'users' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
           <h2 className="text-2xl font-bold text-white mb-6">Manage Users</h2>
           <div className="card-glass p-8 text-center text-slate-400">
             User management interface will be displayed here.
           </div>
        </motion.div>
      )}
      
      {activeTab === 'overview' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
           <h2 className="text-2xl font-bold text-white mb-6">Recent Activity</h2>
           <div className="card-glass p-8 text-center text-slate-400">
             Activity charts and recent logs will be displayed here.
           </div>
        </motion.div>
      )}
    </div>
  );
}
