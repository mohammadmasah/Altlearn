import React from "react";
import SidebarStudent from "./SidebarStudent";
import { Link } from "react-router-dom";
import { HiAcademicCap, HiClock, HiCheckCircle, HiArrowRight, HiCalendar } from "react-icons/hi";
import { SiN8N } from "react-icons/si";

export default function StudentDashboard() {
  // Récupération sécurisée pour éviter les erreurs de rendu initial
  const user = JSON.parse(localStorage.getItem("user")) || { firstname: "Étudiant" };
  const token = localStorage.getItem("token");

  // Données factices pour dynamiser le tableau de bord
  const stats = [
    { id: 1, label: "Cours inscrits", value: "3", icon: HiAcademicCap, color: "text-blue-500 bg-blue-50" },
    { id: 2, label: "Heures apprises", value: "14.5h", icon: HiClock, color: "text-indigo-500 bg-indigo-50" },
    { id: 3, label: "Certificats", value: "1", icon: HiCheckCircle, color: "text-emerald-500 bg-emerald-50" },
  ];

  const upcomingDeadlines = [
    { id: 1, title: "Quiz : Les bases de Node.js", date: "Demain à 23:59", course: "Backend" },
    { id: 2, title: "Projet final : Maquette Tailwind", date: "Dans 3 jours", course: "Frontend" },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans antialiased">
      {/* Sidebar de gauche */}
      <SidebarStudent />

      {/* Contenu Principal du Dashboard */}
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Section de Bienvenue */}
          <div className="bg-linear-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
            <div className="relative z-10 space-y-2 max-w-xl">
              <span className="text-xs font-bold tracking-[0.2em] text-blue-400 uppercase">
                Tableau de bord
              </span>
              <h1 className="text-3xl md:text-4xl font-black tracking-tight">
                Hello, {user.firstname} 👋
              </h1>
              <p className="text-slate-300 text-sm md:text-base font-medium leading-relaxed">
                Prêt à continuer ton apprentissage aujourd'hui ? Tu as fait de super progrès cette semaine, garde le rythme !
              </p>
            </div>
            {/* Formes en arrière-plan pour le style */}
            <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-linear-to-l from-blue-500/10 to-transparent pointer-events-none hidden md:block" />
          </div>

          {/* Grille des Statistiques Flash */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.id} className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{stat.label}</span>
                    <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
                  </div>
                  <div className={`p-3 rounded-xl ${stat.color}`}>
                    <Icon size={24} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Layout à deux colonnes : En cours VS Échéances */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Colonne Gauche : Reprendre le cours actuel (Prend 2/3 de l'espace) */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-xl font-bold text-slate-800 tracking-tight">Continuer l'apprentissage</h2>
              
              <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 group hover:border-slate-300 transition-all">
                <div className="flex gap-4 items-start">
                  <div className="p-4 bg-slate-900 text-white rounded-xl shadow-md shadow-slate-900/10">
                    <SiN8N size={28} />
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">En cours</span>
                    <h3 className="font-bold text-slate-800 text-lg leading-snug group-hover:text-indigo-600 transition-colors">
                      Automatisation et Workflows avec n8n
                    </h3>
                    <p className="text-xs text-slate-400">Prochaine leçon : Les webhooks avancés</p>
                  </div>
                </div>
                
                <div className="w-full md:w-auto flex flex-col items-end gap-2">
                  <span className="text-xs font-bold text-slate-500">40% Complété</span>
                  <div className="w-32 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-linear-to-r from-blue-500 to-indigo-600 h-full w-[40%] rounded-full" />
                  </div>
                  <Link 
                    to="/student/cours" 
                    className="mt-2 w-full md:w-auto inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-indigo-600 text-white text-xs font-bold py-2 px-4 rounded-xl transition-all shadow-sm"
                  >
                    Reprendre
                    <HiArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>

            {/* Colonne Droite : Échéances / Agenda (Prend 1/3 de l'espace) */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-800 tracking-tight">À venir</h2>
              
              <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm p-6 space-y-4">
                {upcomingDeadlines.map((item) => (
                  <div key={item.id} className="flex gap-3 items-start pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                    <div className="p-2 bg-rose-50 text-rose-500 rounded-lg shrink-0">
                      <HiCalendar size={18} />
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="text-xs font-bold text-slate-700 leading-tight line-clamp-1">{item.title}</h4>
                      <p className="text-[11px] text-slate-400 font-medium">{item.course}</p>
                      <span className="inline-block text-[10px] text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded font-semibold mt-1">
                        {item.date}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}