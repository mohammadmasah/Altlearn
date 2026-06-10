import React, { useEffect, useState } from "react";
import axios from "axios";
import SidebarStudent from "./SidebarStudent"; // Ton composant Sidebar (renommé ou importé sous ce nom)
import { HiAcademicCap, HiClock, HiArrowRight } from "react-icons/hi";
import { SiN8N } from "react-icons/si";

export default function StudentCours() {
  // Récupération des infos utilisateur de manière sécurisée
  const user = JSON.parse(localStorage.getItem("user")) || { name: "Étudiant" };
  const token = localStorage.getItem("token");

  // Exemple de données de cours (à remplacer par ton appel API axios plus tard)
  const [courses, setCourses] = useState([
    {
      id: 1,
      title: "Introduction à Node.js & Express",
      category: "Backend",
      progress: 75,
      lessons: 12,
      duration: "6h 30m",
    },
    {
      id: 2,
      title: "Maîtriser Tailwind CSS comme un Pro",
      category: "Frontend",
      progress: 40,
      lessons: 8,
      duration: "4h 15m",
    },
    {
      id: 3,
      title: "Automatisation et Workflows avec n8n",
      category: "DevOps",
      progress: 0,
      lessons: 15,
      duration: "10h 00m",
      isSpecial: true, // Pour matcher ton icône SiN8N de la sidebar
    },
  ]);

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans antialiased">
      {/* Sidebar de gauche */}
      <SidebarStudent />

      {/* Contenu Principal */}
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Header de la page */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-slate-200 pb-5 gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
                Mes Cours
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Ravi de vous revoir, <span className="font-semibold text-indigo-600">{user.name}</span>. Continuez votre apprentissage !
              </p>
            </div>
            
            {/* Statistique rapide en haut à droite */}
            <div className="flex items-center gap-3 bg-white p-3 rounded-xl shadow-sm border border-slate-100">
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                <HiAcademicCap size={24} />
              </div>
              <div>
                <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">Cours Actifs</div>
                <div className="text-lg font-bold text-slate-800">{courses.length}</div>
              </div>
            </div>
          </div>

          {/* Grille des Cours */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div 
                key={course.id} 
                className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden"
              >
                {/* Header de la carte (Dégradé cohérent avec le logo AltLearn) */}
                <div className="h-32 bg-linear-to-br from-slate-900 to-indigo-950 p-6 flex flex-col justify-between relative">
                  <span className="self-start text-[11px] font-semibold uppercase tracking-wider bg-white/10 backdrop-blur-md text-indigo-200 px-2.5 py-1 rounded-md border border-white/10">
                    {course.category}
                  </span>
                  <div className="absolute right-4 bottom-4 text-white/10 group-hover:scale-110 transition-transform duration-300">
                    {course.isSpecial ? <SiN8N size={64} /> : <HiAcademicCap size={64} />}
                  </div>
                </div>

                {/* Corps de la carte */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg leading-snug group-hover:text-indigo-600 transition-colors">
                      {course.title}
                    </h3>
                    
                    {/* Infos secondaires (Durée & Leçons) */}
                    <div className="flex items-center gap-4 text-xs text-slate-400 mt-3 font-medium">
                      <div className="flex items-center gap-1">
                        <HiClock size={14} />
                        {course.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <HiAcademicCap size={14} />
                        {course.lessons} leçons
                      </div>
                    </div>
                  </div>

                  {/* Section Progression */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-500">Progression</span>
                      <span className="text-indigo-600">{course.progress}%</span>
                    </div>
                    {/* Barre de progression */}
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-linear-to-r from-blue-500 to-indigo-600 h-full rounded-full transition-all duration-500"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Bouton d'action */}
                  <button className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold bg-slate-50 hover:bg-linear-to-r hover:from-blue-500 hover:to-indigo-600 text-slate-700 hover:text-white border border-slate-200 hover:border-transparent transition-all duration-200 shadow-sm">
                    {course.progress === 0 ? "Commencer" : "Continuer"}
                    <HiArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </main>
    </div>
  );
}