import axios from "axios";
import { useState } from "react";
import { useParams } from 'react-router-dom'

function Lesson() {
    const { courseId } = useParams();
    const [title, setTitle] = useState("");
    const [htmlContent, setHtmlContent] = useState("");
    const [availableFrom, setAvalibleForm] = useState("");
    const [order, setOrder] = useState(0);
    const [status, setStatus] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setStatus("");
        try {
            const token = localStorage.getItem("token");
            const res = await axios.post(`/api/lessons/`,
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
    return(
        <main>
        <h1>Hello</h1>
        <p>{status}</p>
        <p>{error}</p>
        <div>
                
            <form onSubmit={handleSubmit}>
                <input type="text" value={title} placeholder="Title" onChange={(e) => setTitle(e.target.value)}
                className="border border-blue-600 text-black"/>
                <input type="text" placeholder="htmlContent" value={htmlContent} onChange={(e) => setHtmlContent(e.target.value)}/>
                <input type="date" value={availableFrom} onChange={(e) => setAvalibleForm(e.target.value)} />
                <input type="number" value={order} placeholder="number" onChange={(e) => setOrder(e.target.value)} />
                <button type="submit">send</button>
            </form>
        </div>
        </main>
        
    )
}
export default Lesson;