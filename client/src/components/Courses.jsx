import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import axios from "axios";
import ReadMoreParagraph from './ReadMoreParagraph'
import { CiEdit } from "react-icons/ci";
import { MdDeleteOutline } from "react-icons/md";
import { IoCreateOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

function Courses() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [courses, setCourses] = useState([]);
  const [editingCourse, setEditingCourse] = useState(null);

  const navigate = useNavigate();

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
        setStatus("Courses updated succesfully ✅");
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
        <div className="flex items-center gap-3">
          <IoCreateOutline className="text-blue-500" size={25} />
          <h1 className="text-2xl font-semibold" >Course Management</h1>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg px-4 py-2">
          <span className="text-sm text-gray-500">Total Courses</span>
          <span className="ml-2 bg-blue-100 px-2 py-1 rounded-full text-xs">{courses.length}</span>
        </div>
        </div>
        <form onSubmit={handleSubmit} 
        className="bg-white border border-gray-200 rounded-xl p-6 max-w-2xl mx-auto shadow-sm space-y-4">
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
              <option value="" className="text-black">Select Category</option>
              <option value="Tech">Tech</option>
              <option value="Culture">Culture</option>
              <option value="First Aid">First Aid</option>
              <option value="Other">Other</option>
            </select>

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 pb-20 focus:outline-none focus:ring-3 focus:ring-blue-500"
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
          className="flex items-center gap-3 justify-center w-full border bg-blue-600 border-none text-white py-2 rounded-lg hover:bg-blue-700 transition">
            <span>{editingCourse ? "Update Course" : "Create Course"}</span>
            <IoCreateOutline size={22}/>
          </button>
          {status && <p className="text-gray-600 text-sm font-medium">{status}</p>}
          {error && <p className="text-red-600 text-sm font-medium">{error}</p>}
        </form>
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 mt-8">
          {courses.map((course) => {
            return(
            <div key={course._id}
            className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between">
              <img src={course.imageUrl} alt={course.title} 
              className="w-full h-40 object-cover rounded-lg mb-4"/>
              <h3 className="text-lg font-semibold text-gray-800">{course.title}</h3>
              <div className="flex mb-3">
              <span className=" mt-3 mb-3 bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full">{course.category}</span>
              </div>
              <div className="w-full text-sm text-gray-600 text-justify leading-relaxed block clear-both ">
              <ReadMoreParagraph text={course.description} />
              </div>
              <div className="flex gap-2 mt-5">
              <button onClick={() => handleClickDelete(course._id)}
                className="flex-1 flex items-center gap-3 justify-center border border-red-500 text-red-500  py-2 rounded-lg hover:bg-red-600 hover:text-white transition">
                  <span>Delete Course</span>
                  <MdDeleteOutline className="text-xl"/>

                </button>
              <button onClick={() => startEdit(course)}
                className="flex flex-1 items-center justify-center gap-2 border border-blue-500 text-blue-600 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition"
                ><span>Edit Course</span>
                <CiEdit className="text-xl"/>

                </button>
              </div>
              <button onClick={() => navigate(`/admin/courses/${course._id}/create-lesson`)}
               className="w-full items-center justify-center gap-2 border border-green-500 text-green-600 py-2 rounded-lg hover:bg-green-600 hover:text-white transition mt-3">Create Lessons</button>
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