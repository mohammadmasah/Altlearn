import React, { useState } from "react";
import SidebarStudent from "./SidebarStudent";
import ChangePasswordModal from "./ChangePasswordModal";
import { HiAcademicCap, HiClock, HiArrowRight } from "react-icons/hi2";
import { IoCheckmarkCircle, IoCalendar } from "react-icons/io5";import { Link } from "react-router-dom";
import { SiN8N } from "react-icons/si";

export default function StudentDashboard() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user")) || {});
  const token = localStorage.getItem("token");

  const handlePasswordChanged = () => {
    const updatedUser = { ...user, isFirstLogin: false };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
  };



  return (
    <div className="flex min-h-screen bg-slate-50 font-sans antialiased relative">
      
      <ChangePasswordModal 
        user={user} 
        token={token} 
        onPasswordChanged={handlePasswordChanged} 
      />

      <SidebarStudent />

      <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
        <div className="max-w-7xl mx-auto space-y-8">
          
          <div className="bg-linear-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-8 text-white shadow-xl">
            <div className="space-y-2 max-w-xl">
              <span className="text-xs font-bold tracking-[0.2em] text-blue-400 uppercase">Tableau de bord</span>
              <h1 className="text-3xl md:text-4xl font-black tracking-tight">Hello, {user.firstname} 👋</h1>
              <p className="text-slate-300 text-sm">Prêt à continuer ton apprentissage aujourd'hui ?</p>
            </div>
          </div>

          {/* <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.id} className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{stat.label}</span>
                    <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
                  </div>
                  <div className={`p-3 rounded-xl ${stat.color}`}><Icon size={24} /></div>
                </div>
              );
            })}
          </div> */}

        </div>
      </main>
    </div>
  );
}