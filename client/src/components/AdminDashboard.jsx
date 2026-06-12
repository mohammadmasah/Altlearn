import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "./Sidebar";
import { HiAcademicCap, HiUserGroup } from "react-icons/hi";
import { SiN8N } from "react-icons/si";
import { MdOutlinePendingActions } from "react-icons/md";
import { useNavigate } from "react-router-dom";


export default function AdminDashboard() {
  const [stats, setStats] = useState({
    students: 0,
    pending: 0,
    courses: 0,
  });

  const navigate = useNavigate();   
  const token = localStorage.getItem("token");
  const authHeader = { headers: { Authorization: `Bearer ${token}` } };

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const usersRes = await axios.get("http://localhost:4242/api/user", authHeader);
        const coursesRes = await axios.get("http://localhost:4242/api/courses", authHeader);
        const pendingRes = await axios.get("http://localhost:4242/api/admin/pending-users", authHeader);

        const students = usersRes.data.users.filter(
          (u) => u.status === "approved" && u.role === "student"
        ).length;

        setStats({
          students,
          pending: pendingRes.data.length,
          courses: coursesRes.data.courses.length,
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-8 bg-gray-50">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex items-center gap-4">
            <HiAcademicCap className="text-blue-600" size={40} />
            <div>
              <p className="text-sm text-gray-500">Approved Students</p>
              <p className="text-3xl font-bold text-gray-800">{stats.students}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex items-center gap-4">
            <MdOutlinePendingActions className="text-yellow-500" size={40} />
            <div>
              <p className="text-sm text-gray-500">Pending Requests</p>
              <p className="text-3xl font-bold text-gray-800">{stats.pending}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex items-center gap-4">
            <SiN8N className="text-green-600" size={40} />
            <div>
              <p className="text-sm text-gray-500">Total Courses</p>
              <p className="text-3xl font-bold text-gray-800">{stats.courses}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-sm p-8 text-white">
          <h2 className="text-2xl font-bold mb-2">Welcome back, Admin</h2>
          <p className="text-blue-100 max-w-2xl">
            From this dashboard you can import and approve students, create courses and lessons,
            build quizzes, and assign students to their courses. Use the menu on the left to navigate.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
                onClick={() => navigate("/admin/students")}
                className="bg-white/15 px-4 py-2 rounded-lg text-sm hover:bg-white/25 transition"
            >
                Manage Students
            </button>
            <button
                onClick={() => navigate("/admin/courses")}
                className="bg-white/15 px-4 py-2 rounded-lg text-sm hover:bg-white/25 transition"
            >
                Create Courses
            </button>
            <button
                onClick={() => navigate("/admin/dashverifyrequist")}
                className="bg-white/15 px-4 py-2 rounded-lg text-sm hover:bg-white/25 transition"
            >
                Approve Requests
            </button>
          </div>
        </div>

      </main>
    </div>
  );
}