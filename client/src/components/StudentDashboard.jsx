import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import SidebarStudent from "./SidebarStudent";
import ChangePasswordModal from "./ChangePasswordModal";
import { HiAcademicCap, HiClock, HiArrowRight, HiCheckCircle, HiPlay } from "react-icons/hi2";
import { SiN8N } from "react-icons/si";

export default function StudentDashboard() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user")) || {});
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [courseProgress, setCourseProgress] = useState({});
  const [lessonsCount, setLessonsCount] = useState({});


  const handleClick = (courseId) => {
    navigate(`/student/cours/${courseId}/lessons`);
  };

  const handlePasswordChanged = () => {
    const updatedUser = { ...user, isFirstLogin: false };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  const fetchProgress = async (courseId) => {
    try {
      const res = await axios.get(`/api/progress/${courseId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCourseProgress(prev => ({
        ...prev,
        [courseId]: res.data.progress
          ? Math.round((res.data.progress.completedLessons.length / res.data.progress.totalLessons) * 100)
          : 0
      }));
    } catch (error) {
      console.error("Erreur lors de la récupération de la progression", error);
    }
  };

  const fetchLessons = async (courseId) => {
    try {
      const res = await axios.get(`/api/courses/${courseId}/lessons`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setLessonsCount(prev => ({
        ...prev,
        [courseId]: res.data.lessons.length
      }));
    } catch (error) {
      console.error("Error", error);
    }
  };

  useEffect(() => {
    const fetchCourses = async () => {
      const res = await axios.get('/api/courses/my-courses', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const fetchedCourses = res.data.courses;
      setCourses(fetchedCourses);

      fetchedCourses.forEach(course => {
        fetchProgress(course._id);
        fetchLessons(course._id);
      });
    };

    fetchCourses();
  }, []);


  const activeCourses = courses.filter(course => {
    const progress = courseProgress[course._id] ?? 0;
    return progress > 0 && progress < 100;
  });

  const completedCourses = courses.filter(course => {
    const progress = courseProgress[course._id] ?? 100;
    return progress === 100;
  });

  const totalCoursesCount = courses.length;
  const completedCoursesCount = completedCourses.length;
  const notStartedCount = totalCoursesCount - (activeCourses.length + completedCoursesCount);

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans antialiased relative">
      <ChangePasswordModal
        user={user}
        token={token}
        onPasswordChanged={handlePasswordChanged}
      />

      <SidebarStudent />

      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        <div className="max-w-7xl mx-auto space-y-10">

          {/* BANNER BIENVENUE */}
          <div className="bg-linear-to-r from-slate-950 via-indigo-950 to-slate-950 rounded-3xl p-8 text-white shadow-xl border border-slate-800">
            <div className="space-y-2 max-w-xl">
              <span className="text-xs font-bold tracking-[0.2em] text-indigo-400 uppercase">Espace Apprenant</span>
              <h1 className="text-3xl md:text-4xl font-black tracking-tight">Bonjour, {user.firstname} 👋</h1>
              <p className="text-slate-400 text-sm">Ravi de te revoir. Voici un œil sur tes progrès du jour.</p>
            </div>
          </div>

          {/* SECTION STATISTIQUES GLOBALES */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
              <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600">
                <HiCheckCircle size={24} />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Terminés</p>
                <p className="text-2xl font-bold text-slate-800">{completedCoursesCount} / {courses.length}</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
              <div className="p-3 rounded-xl bg-amber-50 text-amber-600">
                <HiPlay size={24} />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">En cours</p>
                <p className="text-2xl font-bold text-slate-800">{activeCourses.length}</p>
              </div>
            </div>



            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
              <div className="p-3 rounded-xl bg-slate-100 text-slate-500">
                <HiAcademicCap size={24} />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Pas encore débutés</p>
                <p className="text-2xl font-bold text-slate-800">{notStartedCount}</p>
              </div>
            </div>
          </div>

          <hr className="border-slate-200" />

          {/* SECTION : EN COURS D'APPRENTISSAGE */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse"></span>
              <h2 className="text-xl font-bold text-slate-800">En cours d'apprentissage ({activeCourses.length})</h2>
            </div>

            {activeCourses.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 border border-dashed border-slate-200 text-center text-slate-500 text-sm">
                Aucun cours en cours actuellement. Lancez un nouveau cours pour le voir apparaître ici !
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeCourses.map((course) => {
                  const progress = courseProgress[course._id] ?? 0;
                  return (
                    <div key={course._id} className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden">
                      <div className="h-28 bg-linear-to-br from-slate-900 to-indigo-950 p-5 flex flex-col justify-between relative">
                        <span className="self-start text-[10px] font-bold uppercase tracking-wider bg-white/10 backdrop-blur-md text-indigo-200 px-2.5 py-1 rounded-md border border-white/10">
                          {course.category}
                        </span>
                        <div className="absolute right-4 bottom-4 text-white/5 group-hover:text-white/10 group-hover:scale-105 transition-all duration-300">
                          {course.isSpecial ? <SiN8N size={56} /> : <HiAcademicCap size={56} />}
                        </div>
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between space-y-5">
                        <div>
                          <h3 className="font-bold text-slate-800 text-base leading-snug group-hover:text-indigo-600 transition-colors line-clamp-2">
                            {course.title}
                          </h3>
                          <div className="flex items-center gap-4 text-xs text-slate-400 mt-2 font-medium">
                            <div className="flex items-center gap-1"><HiAcademicCap size={14} />{lessonsCount[course._id] ?? 0} leçons</div>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs font-semibold">
                            <span className="text-indigo-600">Progression</span>
                            <span className="text-slate-700">{progress}%</span>
                          </div>
                          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                            <div className="bg-linear-to-r from-blue-500 to-indigo-600 h-full rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
                          </div>
                        </div>

                        <button onClick={() => handleClick(course._id)} className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl text-xs font-bold bg-slate-50 hover:bg-linear-to-r hover:from-blue-500 hover:to-indigo-600 text-slate-700 hover:text-white border border-slate-200 hover:border-transparent transition-all duration-200 shadow-sm">
                          Continuer l'apprentissage
                          <HiArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* SECTION : COURS TERMINÉS */}
          <div className="space-y-4 pt-4">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              🏆 Cours terminés ({completedCoursesCount})
            </h2>

            {completedCoursesCount === 0 ? (
              <div className="bg-white rounded-2xl p-8 border border-dashed border-slate-200 text-center text-slate-400 text-sm">
                Vos cours complétés à 100% s'afficheront ici. Donnez le meilleur de vous-même ! 💪
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {completedCourses.map((course) => (
                  <div key={course._id} className="group bg-linear-to-b from-white to-emerald-50/20 rounded-2xl border border-emerald-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden relative">
                    <div className="absolute top-3 right-3 z-10 bg-emerald-500 text-white p-1 rounded-full shadow-sm">
                      <HiCheckCircle size={18} />
                    </div>

                    <div className="h-24 bg-linear-to-br from-emerald-950 to-slate-900 p-5 flex flex-col justify-between relative">
                      <span className="self-start text-[10px] font-bold uppercase tracking-wider bg-white/10 backdrop-blur-md text-emerald-200 px-2.5 py-1 rounded-md border border-white/10">
                        {course.category}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-5">
                      <div>
                        <h3 className="font-bold text-slate-800 text-base leading-snug line-clamp-2">
                          {course.title}
                        </h3>
                        <p className="text-xs text-emerald-600 font-semibold mt-1 flex items-center gap-1">
                          Complété avec succès !
                        </p>
                      </div>

                      <div className="space-y-1.5">
                        <div className="w-full bg-emerald-100 h-2 rounded-full overflow-hidden">
                          <div className="bg-emerald-500 h-full rounded-full" style={{ width: '100%' }} />
                        </div>
                      </div>

                      <button onClick={() => handleClick(course._id)} className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl text-xs font-bold bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 hover:border-transparent transition-all duration-200 shadow-sm">
                        Revoir le cours
                        <HiArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>


        </div>
      </main>
    </div>
  );
}