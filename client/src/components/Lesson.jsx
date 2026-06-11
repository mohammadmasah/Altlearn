import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from 'react-router-dom'
import Sidebar from './Sidebar'
import { IoCreateOutline } from "react-icons/io5";

function Lesson() {
    const { courseId } = useParams();
    const [title, setTitle] = useState("");
    const [htmlContent, setHtmlContent] = useState("");
    const [availableFrom, setAvalibleForm] = useState("");
    const [order, setOrder] = useState(0);
    const [status, setStatus] = useState("");
    const [error, setError] = useState("");
    const [lessons, setLessons] = useState([]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setStatus("");
        try {
            const token = localStorage.getItem("token");
            const res = await axios.post(`/api/lessons`,
                {
                    title,
                    htmlContent,
                    courseId,
                    availableFrom: availableFrom ? new Date(availableFrom).toISOString() : null,
                    order: Number(order)
                },
                {
                    headers: {
                        Authorization:`Bearer ${token}`
                    },
                },
            );
            setStatus(res.data.message);
            setTitle("");
            setHtmlContent("");
            setAvalibleForm("");
            setOrder(0);
        } catch (error) {
            setError(error.response?.data?.message || "Something went wrong");
        }
    }
    useEffect(() => {
        const fetchLesson = async() => {
            try {
                const token = localStorage.getItem("token");
                const res = await axios.get(`/api/lessons/course/${courseId}`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                setLessons(res.data.lessons);
            } catch (error) {
                setError(error.response?.data?.message || "worning in fetch lesson");
            }
        }
        fetchLesson();
    },[]);
    return(
        <div className="flex min-h-screen">
            <Sidebar />
        <main className="flex-1 p-6 bg-gray-50 justify-between items-center ">
        <div className="flex items-center gap-3">
          <IoCreateOutline className="text-blue-500" size={25} />
          <h1 className="text-2xl font-semibold" >Course Management</h1>
        </div>
        <div>
            <form onSubmit={handleSubmit}
            className="bg-white border border-gray-200 rounded-xl p-6 max-w-2xl mx-auto shadow-sm space-y-4">
                <input type="text" value={title} placeholder="Title" onChange={(e) => setTitle(e.target.value)}
                 className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                <textarea type="text" placeholder="Lesson Content" value={htmlContent} onChange={(e) => setHtmlContent(e.target.value)}
                 className="pb-40 w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                <input type="datetime-local" value={availableFrom} onChange={(e) => setAvalibleForm(e.target.value)} 
                 className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                <input type="number" value={order} placeholder="number" onChange={(e) => setOrder(e.target.value)} 
                 className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                <button type="submit"
                className="flex items-center gap-3 justify-center w-full border bg-blue-600 border-none text-white py-2 rounded-lg hover:bg-blue-700 transition">Create Lesson</button>
                {status && <p className="text-gray-600 text-sm font-medium">{status}</p>}
                {error && <p className="text-red-600 text-sm font-medium">{error}</p>}
            </form> 
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 mt-8">
            {lessons.map((lesson) => {
                return(
                    <p key={lesson._id}>{lesson.title}</p>
                )
            })}

        </div>
        </main>
        </div>
    )
}
export default Lesson;