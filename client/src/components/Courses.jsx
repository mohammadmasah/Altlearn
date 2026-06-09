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
  const [editingCourse, setEditingCourse] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingCourse) {
      await handleClickEdit(editingCourse);
      return;
    } else {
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

    const handleClickEdit = async (id) => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.patch(`/api/courses/${id}`, {
          title,
          description,
          category,
          imageUrl,
        }, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setStatus("Courses updated succesfully");
        setCourses((prev) =>
        prev.map((course) => course._id === id ? res.data.course: course)
      );
      setEditingCourse(null);
      setTitle("");
      setDescription("");
      setCategory("");
      setImageUrl("");

      } catch (error) {
        setError(error.response?.data?.message || "Failed to update course");
      }

    }
    const startEdit = (course) => {
      setEditingCourse(course._id);
      setTitle(course.title);
      setDescription(course.description);
      setCategory(course.category);
      setImageUrl(course.imageUrl);
    };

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

      <main className="flex-1 p-6 bg-gray-50 justify-between items-center">
        <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold" >Course Management</h1>
          <p className="text-sm text-gray-500">Create, update and manage courses</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg px-4 py-2">
          <span className="text-sm text-gray-500">Total Courses</span>
          <span className="ml-2 bg-blue-100 px-2 py-1 rounded-full text-xs">{courses.length}</span>
        </div>
        </div>
        <form onSubmit={handleSubmit} 
        className="bg-white border border-gray-200 rounded-xl p-6 max-w-xl shadow-sm space-y-4">
          <h2 className="text-xl font-semibold text-gray-800">{editingCourse ? "Update Course" : "Create New Course"}</h2>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

            <select
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border border-gray-300 text-gray-500 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Category</option>
              <option value="Tech">Tech</option>
              <option value="Culture">Culture</option>
              <option value="First Aid">First Aid</option>
              <option value="Other">Other</option>
            </select>

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-3 focus:ring-blue-500"
          />

          <input
            type="file"
            placeholder="Image URL"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="border rounded-lg border-gray-300 text-sm text-gray-500
            file:mr-4 file:py-2 file:px-4 file:rounded-l-lg file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100
            file:border-0"
          />

          <button type="submit"
          className="w-full border bg-blue-600 border-none text-white py-2 rounded-lg hover:bg-blue-700 transition">
            {editingCourse ? "Update Course" : "Create Course"}
          </button>
          {status && <p className="text-gray-600 text-sm font-medium">{status}</p>}
          {error && <p className="text-red-600 text-sm font-medium">{error}</p>}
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
              <button onClick={() => startEdit(course)}>Edit Course</button>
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