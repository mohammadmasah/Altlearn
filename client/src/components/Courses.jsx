import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import axios from "axios";

function Courses() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [courses, setCourses] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem('token');

      const res = await axios.post(
        "/api/courses",
        {
          title,
          description,
          category,
          imageUrl,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStatus(res.data.message);
      setCourses((prev)=> [
        ...prev, res.data.course
      ]);
      console.log(res.data.message);
      

      setTitle("");
      setDescription("");
      setCategory("");
      setImageUrl("");
    } catch (error) {
      setError(error.response?.data?.message || "Something went wrong");
    }
  };

useEffect(() => {
  const fetchCourses = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("/api/courses", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCourses(res.data.courses);
      setError("");
    } catch (error) {
      setError(error.response?.data?.message || "Failed to load courses");
    }
  };

  fetchCourses();
}, []);

  const handleClickDelete = async(id) => {
    const adminConfirmed = window.confirm("Are you sure you want to delete this course?");

    if (!adminConfirmed) {
      console.log("Delete operation canceled by Admin");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const res = await axios.delete(`/api/courses/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log(res.data.message);
      setStatus("Course deleted successfully");

      setCourses((prev) =>
      prev.filter((course) => course._id !==id))
    } catch (error) {
      setError(error.response?.data?.message || "Failed to delete course");
      
    }
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1 p-6 bg-gray-50">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            type="text"
            placeholder="Image URL"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />

          <button type="submit">
            Create Course
          </button>
          {status && <p>{status}</p>}
          {error && <p>{error}</p>}
        </form>
        <div>
          {courses.map((course) => {
            return(
            <div key={course._id}>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <p>{course.category}</p>
              <p>{course.imageUrl}</p>
              <button onClick={() => handleClickDelete(course._id)}>Delete Course</button>
            </div>
            );
          })}
          {courses.length === 0 && (
            <p>No courses found</p>
          )}
        </div>
      </main>
    </div>
  );
}

export default Courses;