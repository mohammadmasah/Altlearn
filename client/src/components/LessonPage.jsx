import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link, Navigate, useNavigate } from "react-router-dom";
import { HiArrowLeft, HiArrowRight, HiChevronLeft, HiPlay, HiCheckCircle } from "react-icons/hi2";

export default function LessonPage() {
    const { courseId } = useParams();
    const token = localStorage.getItem("token");

    const [lessons, setLessons] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    useEffect(() => {
        const fetchLessons = async () => {

            try {
                const res = await axios.get(`/api/courses/${courseId}/lessons`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setLessons(res.data.lessons);

                const progressRes = await axios.get(`/api/progress/${courseId}`, {
                    headers: { Authorization: `Bearer ${token}` }
                })

                if (progressRes.data.progress) {
                    setCurrentIndex(progressRes.data.progress.lastLessonIndex);
                }

            } catch (error) {
                console.error("Error", error);

            } finally {
                setLoading(false);
            }
        };

        fetchLessons();
    }, [courseId, token]);


    // Progress
    const saveProgress = async (newIndex, lessonId) => {
        try {
            await axios.post(`/api/progress/${courseId}`,
                {
                    lastLessonIndex: newIndex,
                    lessonId,
                    totalLessons: lessons.length
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );
        } catch (error) {
            console.error("Erreur lors de la sauvegarde de la progression");
        }
    };

    // Handle next/prev
    const handleNext = () => {
        const finishedLessonId = lessons[currentIndex]._id;

        if (currentIndex === lessons.length - 1) {
            saveProgress(currentIndex, finishedLessonId);
            navigate(`/student/cours/${courseId}/completed`);
            return;
        }

        const newIndex = currentIndex + 1;
        setCurrentIndex(newIndex);
        saveProgress(newIndex, finishedLessonId);
    };

    const handlePrev = () => {
        const newIndex = currentIndex - 1;
        setCurrentIndex(newIndex);
        saveProgress(newIndex);
    };

    const handleJump = (index) => {
        setCurrentIndex(index);
        saveProgress(index);
    };


    if (loading) {
        return (
            <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center gap-4 text-white">
                <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                <p className="text-slate-400 text-sm font-medium">Chargement de votre leçon...</p>
            </div>
        );
    }

    if (lessons.length === 0) {
        return (
            <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 mb-4">
                    <HiPlay size={32} />
                </div>
                <h2 className="text-xl font-bold text-slate-800">Aucune leçon disponible</h2>
                <p className="text-slate-500 text-sm mt-1 max-w-xs">Ce cours n'a pas encore de contenu publié.</p>
                <Link to="/student/cours" className="mt-6 text-sm font-semibold text-indigo-600 flex items-center gap-1 hover:underline">
                    <HiChevronLeft size={16} /> Retour aux cours
                </Link>
            </div>
        );
    }

    const currentLesson = lessons[currentIndex];
    const progressPercent = Math.round(((currentIndex + 1) / lessons.length) * 100);

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row antialiased font-sans">

            <div className="flex-1 flex flex-col min-w-0">

                <header className="bg-white border-b border-slate-200/80 px-6 py-4 flex items-center justify-between sticky top-0 z-20 shadow-sm">
                    <div className="flex items-center gap-4 min-w-0">
                        <Link
                            to="/student/cours"
                            className="p-2 text-slate-400 hover:text-slate-600 bg-slate-50 hover:bg-slate-100 rounded-xl transition-all"
                            title="Retour aux cours"
                        >
                            <HiChevronLeft size={20} />
                        </Link>
                        <div className="min-w-0">
                            <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest block">
                                Leçon {currentIndex + 1} sur {lessons.length}
                            </span>
                            <h1 className="text-lg font-bold text-slate-800 tracking-tight truncate">
                                {currentLesson.title}
                            </h1>
                        </div>
                    </div>

                    <div className="hidden sm:flex items-center gap-3">
                        <span className="text-xs font-bold text-slate-500">{progressPercent}% complété</span>
                        <div className="w-24 bg-slate-100 h-2 rounded-full overflow-hidden">
                            <div
                                className="bg-linear-to-r from-blue-500 to-indigo-600 h-full rounded-full transition-all duration-300"
                                style={{ width: `${progressPercent}%` }}
                            />
                        </div>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto px-6 py-10 md:px-12 lg:px-16 max-w-4xl mx-auto w-full pb-32">
                    <article className="prose prose-slate max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 prose-img:rounded-2xl prose-pre:bg-slate-900 prose-pre:rounded-2xl">
                        <div dangerouslySetInnerHTML={{ __html: currentLesson.htmlContent }} />
                    </article>
                </main>

                <footer className="bg-white border-t border-slate-200/80 p-4 fixed bottom-0 left-0 right-0 lg:right-80 shadow-[0_-4px_20px_-4px_rgba(0,0,0,0.05)] z-20 flex items-center justify-between transition-all">
                    <button
                        onClick={handlePrev}
                        disabled={currentIndex === 0}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white disabled:cursor-not-allowed transition-all"
                    >
                        <HiArrowLeft size={16} />
                        Précédent
                    </button>

                    <button
                        onClick={handleNext}
                        className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-linear-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 disabled:from-slate-300 disabled:to-slate-400 disabled:cursor-not-allowed shadow-md shadow-indigo-500/10 transition-all" >
                        {currentIndex === lessons.length - 1 ? "Cours Terminé" : "Suivant"}
                        <HiArrowRight size={16} />
                    </button>
                </footer>
            </div>

            <aside className="w-full lg:w-80 bg-white border-t lg:border-t-0 lg:border-l border-slate-200/80 flex flex-col h-auto lg:h-screen sticky top-0 overflow-y-auto z-10">
                <div className="p-6 border-b border-slate-200/80 bg-slate-50/50">
                    <h3 className="font-bold text-slate-800 tracking-tight">Sommaire du cours</h3>
                    <p className="text-xs text-slate-400 mt-1">{lessons.length} chapitres au total</p>
                </div>

                <nav className="p-4 space-y-1 flex-1">
                    {lessons.map((lesson, index) => {
                        const isActive = index === currentIndex;
                        const isCompleted = index < currentIndex;

                        return (
                            <button
                                key={lesson._id || index}
                                onClick={() => handleJump(index)}
                                className={`w-full flex items-start gap-3 p-3.5 rounded-xl text-left transition-all relative ${isActive
                                    ? "bg-indigo-50 text-indigo-900 font-semibold border border-indigo-100"
                                    : "hover:bg-slate-50 text-slate-600 font-medium"
                                    }`}
                            >
                                <div className="mt-0.5 shrink-0">
                                    {isCompleted ? (
                                        <HiCheckCircle size={18} className="text-emerald-500" />
                                    ) : isActive ? (
                                        <div className="w-4.5 h-4.5 rounded-full border-2 border-indigo-600 flex items-center justify-center">
                                            <div className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />
                                        </div>
                                    ) : (
                                        <div className="w-4.5 h-4.5 rounded-full border-2 border-slate-300 bg-white flex items-center justify-center text-[10px] text-slate-400 font-bold">
                                            {index + 1}
                                        </div>
                                    )}
                                </div>

                                <div className="min-w-0">
                                    <p className={`text-sm leading-tight line-clamp-2 ${isActive ? "text-indigo-900" : "text-slate-700"}`}>
                                        {lesson.title}
                                    </p>
                                </div>
                            </button>
                        );
                    })}
                </nav>
            </aside>

        </div>
    );
}