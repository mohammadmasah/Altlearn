import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import SidebarStudent from "./SidebarStudent";
import { HiAcademicCap, HiClock, HiArrowRight } from "react-icons/hi";
import { SiN8N } from "react-icons/si";

export default function StudentCours() {
  const user = JSON.parse(localStorage.getItem("user")) || { name: "Étudiant" };
  const token = localStorage.getItem("token");

  const [courses, setCourses] = useState([]);
  const [courseProgress, setCourseProgress] = useState({});
  const [lessonsCount, setLessonsCount] = useState({});
  const navigate = useNavigate();


  const handleClick = (courseId) => {
    navigate(`/student/cours/${courseId}/lessons`)
  }

  const fetchProgress = async (courseId) => {
    try {
      const res = await axios.get(`/api/progress/${courseId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setCourseProgress(prev => ({
        ...prev,
        [courseId]: res.data.progress
          ? Math.round((res.data.progress.completedLessons.length / res.data.progress.totalLessons) * 100)
          : 0
      }));

    } catch (error) {
      console.error("Eurreur lors de la récuperation de la progression");
    }
  }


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



  return (
    <div className="flex min-h-screen bg-slate-50 font-sans antialiased">
      <SidebarStudent />

      <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-slate-200 pb-5 gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
                Mes Cours
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Ravi de vous revoir, <span className="font-semibold text-indigo-600">{user.name}</span>. Continuez votre apprentissage !
              </p>
            </div>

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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses
              .filter((course) => (courseProgress[course._id] ?? 0) < 100)
              .sort((a, b) => {
                if (a.category !== b.category) {
                  return a.category.localeCompare(b.category);
                }
                return (courseProgress[b._id] ?? 0) - (courseProgress[a._id] ?? 0);
              })
              .map((course) => (
                <div
                  key={course._id}
                  className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden"
                >
                  <div className="h-32 bg-linear-to-br from-slate-900 to-indigo-950 p-6 flex flex-col justify-between relative">
                    <span className="self-start text-[11px] font-semibold uppercase tracking-wider bg-white/10 backdrop-blur-md text-indigo-200 px-2.5 py-1 rounded-md border border-white/10">
                      {course.category}
                    </span>
                    <div className="absolute right-4 bottom-4 text-white/10 group-hover:scale-110 transition-transform duration-300">
                      {course.isSpecial ? <SiN8N size={64} /> : <HiAcademicCap size={64} />}
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                    <div>
                      <h3 className="font-bold text-slate-800 text-lg leading-snug group-hover:text-indigo-600 transition-colors">
                        {course.title}
                      </h3>

                      <div className="flex items-center gap-4 text-xs text-slate-400 mt-3 font-medium">

                        <div className="flex items-center gap-1">
                          <HiAcademicCap size={14} />
                          {lessonsCount[course._id] ?? 0} leçons
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-500">Progression</span>
                        <span>{courseProgress[course._id] ?? 0}%</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-linear-to-r from-blue-500 to-indigo-600 h-full rounded-full transition-all duration-500"
                          style={{ width: `${courseProgress[course._id] ?? 0}%` }}
                        />
                      </div>
                    </div>

                    <button onClick={() => handleClick(course._id)} className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold bg-slate-50 hover:bg-linear-to-r hover:from-blue-500 hover:to-indigo-600 text-slate-700 hover:text-white border border-slate-200 hover:border-transparent transition-all duration-200 shadow-sm">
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