import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "./Sidebar";
import { HiUserGroup, HiArrowRight, HiMagnifyingGlass, HiBell } from "react-icons/hi2";
import { SiN8N } from "react-icons/si";
import { MdOutlinePendingActions } from "react-icons/md";
import { MdDashboard } from "react-icons/md";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    students: 0,
    pending: 0,
    courses: 0,
  });

  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const authHeader = { headers: { Authorization: `Bearer ${token}` } };

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const usersRes = await axios.get("http://localhost:4242/api/user", authHeader);
        const coursesRes = await axios.get("http://localhost:4242/api/courses", authHeader);
        const pendingRes = await axios.get("http://localhost:4242/api/admin/pending-users", authHeader);

        const students = usersRes.data.users.filter(
          (u) => u.status === "approved" && u.role === "student"
        ).length;

        setStats({
          students,
          pending: pendingRes.data.length,
          courses: coursesRes.data.courses.length,
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  const today = new Date();
  const formattedDate = today.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  });
  const finalDateStr = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);

  return (
    <div className="flex min-h-screen bg-[#070913] font-sans antialiased relative text-slate-200">
      <Sidebar />

      <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
        <div className="max-w-7xl mx-auto space-y-10">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-1">
              <span className="text-[10px] font-bold tracking-[0.2em] text-slate-500 uppercase">
                ESPACE ADMINISTRATION
              </span>
              <h1 className="text-3xl font-bold tracking-tight text-white">
                Tableau de <span className="text-[#a582ff]">Bord</span>
              </h1>
            </div>

            <div className="flex flex-wrap items-center justify-start md:justify-end gap-4 md:gap-6">
              <span className="text-[11px] font-bold tracking-wider text-slate-400 bg-[#121425] px-3.5 py-2 rounded-xl border border-slate-800/80 uppercase">
                {finalDateStr}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

            <div className="bg-linear-to-b from-[#111327] to-[#0d0f1f] p-6 rounded-2xl border border-slate-800/60 flex flex-col justify-between h-32 relative overflow-hidden group">
              <div className="absolute -right-4 -bottom-4 text-indigo-500/5 group-hover:scale-110 transition-transform duration-300">
                <HiUserGroup size={90} />
              </div>
              <div className="text-indigo-400 bg-indigo-500/10 w-7 h-7 rounded-lg flex items-center justify-center">
                <HiUserGroup size={16} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white tracking-tight">{stats.students}</p>
                <p className="text-[11px] text-slate-500 font-medium mt-0.5">Étudiants Approuvés</p>
              </div>
            </div>

            <div className="bg-linear-to-b from-[#111327] to-[#0d0f1f] p-6 rounded-2xl border border-slate-800/60 flex flex-col justify-between h-32 relative overflow-hidden group">
              <div className="absolute -right-4 -bottom-4 text-amber-500/5 group-hover:scale-110 transition-transform duration-300">
                <MdOutlinePendingActions size={90} />
              </div>
              <div className="text-amber-400 bg-amber-500/10 w-7 h-7 rounded-lg flex items-center justify-center">
                <MdOutlinePendingActions size={16} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white tracking-tight">{stats.pending}</p>
                <p className="text-[11px] text-slate-500 font-medium mt-0.5">Demandes en Attente</p>
              </div>
            </div>

            <div className="bg-linear-to-b from-[#111327] to-[#0d0f1f] p-6 rounded-2xl border border-slate-800/60 flex flex-col justify-between h-32 relative overflow-hidden group">
              <div className="absolute -right-4 -bottom-4 text-emerald-500/5 group-hover:scale-110 transition-transform duration-300">
                <SiN8N size={90} />
              </div>
              <div className="text-emerald-400 bg-emerald-500/10 w-7 h-7 rounded-lg flex items-center justify-center">
                <SiN8N size={14} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white tracking-tight">{stats.courses}</p>
                <p className="text-[11px] text-slate-500 font-medium mt-0.5">Total des Cours</p>
              </div>
            </div>

            <div className="bg-linear-to-b from-[#111327] to-[#0d0f1f] p-6 rounded-2xl border border-slate-800/60 flex flex-col justify-between h-32 relative overflow-hidden group">
              <div className="text-[#38bdf8] bg-sky-500/10 w-7 h-7 rounded-lg flex items-center justify-center">
                <MdDashboard size={16} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white tracking-tight">Actif</p>
                <p className="text-[11px] text-slate-500 font-medium mt-0.5">Statut Système</p>
              </div>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}