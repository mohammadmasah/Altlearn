import {useEffect, useState} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";


const API = "http://localhost:4242/api/user"


const emptyForm = { firstname: "", lastname: "", email: "" };

function EditModal({ title, onClose, onSave, form, onChange, saveLabel }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="font-semibold text-gray-800">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl leading-none">&times;</button>
        </div>
        <div className="px-6 py-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Firstname</label>
            <input
              autoFocus
              value={form.firstname}
              onChange={(e) => onChange({ ...form, firstname: e.target.value })}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Lastname</label>
            <input
              value={form.lastname}
              onChange={(e) => onChange({ ...form, lastname: e.target.value })}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Email</label>
            <input
              value={form.email}
              type="email"
              onChange={(e) => onChange({ ...form, email: e.target.value })}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50">Cancel</button>
          <button
            onClick={onSave}
            disabled={!form.firstname.trim() || !form.email.trim()}
            className="px-4 py-2 text-sm text-white bg-blue-600 rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {saveLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

function DeleteModal({ name, onClose, onConfirm }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-sm mx-4">
        <div className="px-6 py-5">
          <h2 className="font-semibold text-gray-800 mb-2">Delete User</h2>
          <p className="text-sm text-gray-500">
            Are you sure you want to delete <span className="font-medium text-gray-700">{name}</span>? This cannot be undone.
          </p>
        </div>
        <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50">Cancel</button>
          <button onClick={onConfirm} className="px-4 py-2 text-sm text-white bg-red-600 rounded hover:bg-red-700">Delete</button>
        </div>
      </div>
    </div>
  );
}


export default function StudentList() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editTarget, setEditTarget] = useState(null);
    const [editForm, setEditForm] = useState(emptyForm);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [importMessage, setImportMessage] = useState("");

    const [assignTarget, setAssignTarget] = useState(null);   
    const [allCourses, setAllCourses] = useState([]);          
    const [selectedCourses, setSelectedCourses] = useState([]); 
    const navigate = useNavigate();

    const token = localStorage.getItem("token");
    const authHeader = { headers: { Authorization: `Bearer ${token}` } };

    // fetch all users from backend here
        const fetchUsers = async () => {
            try {
                const res = await axios.get(API, authHeader);
                const approvedStudents = res.data.users.filter(
                    (u) => u.status === "approved" && u.role === "student"
                );
                setUsers(approvedStudents);
            } catch (err) {
                if (err.response?.status === 401) navigate("/login");
            } finally {
                setLoading(false);
            }
        };

    // fetch all courses here
        const fetchCourses = async () => {
          try {
              const res = await axios.get("http://localhost:4242/api/courses", authHeader);
              setAllCourses(res.data.courses);
          } catch (err) {
              console.error(err);
          }
        };

        useEffect(() => {
            fetchUsers();
            fetchCourses();
        }, []);

    // CSV import
        const handleCSVImport = async (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const formData = new FormData();
            formData.append("file", file)

            try {
                // const res = await axios.post(`${API}import`, formData, {
                const res = await axios.post(`${API}/import`, formData, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data",
                    },
                });
                setImportMessage(res.data.message + " (" + res.data.count + ")");
                fetchUsers();
            } catch (err) {
                setImportMessage("Import failed !");
            }
        };

    // open edit modal
        const openEdit = (u) => {
            setEditTarget(u);
            setEditForm({ firstname: u.firstname, lastname: u.lastname, email: u.email});
        };

    // save edit
        const saveEdit = async () => {
            try {
                await axios.patch(`${API}/${editTarget._id}`, editForm, authHeader);
                setEditTarget(null);
                fetchUsers();
            } catch (err) {
                console.error(err);
            }
        };

    // confirm delete
        const confirmDelete = async () => {
            try {
                await axios.delete(`${API}/${deleteTarget._id}`, authHeader);
                setDeleteTarget(null);
                fetchUsers();
            } catch (err) {
                console.error(err);
            }
        };

    // open the assign modal for a student
        const openAssign = (student) => {
          setAssignTarget(student);
          setSelectedCourses(student.cours || []);  // pre-check courses they already have
        };

// toggle a course checkbox
        const toggleCourse = (courseId) => {
          setSelectedCourses((prev) =>
          prev.includes(courseId)
            ? prev.filter((id) => id !== courseId)  // uncheck
            : [...prev, courseId]                    // check
          );
        };

// save the course assignment
        const saveAssign = async () => {
          try {
              // assign this student to each selected course
              for (const courseId of selectedCourses) {
                await axios.patch(
                    `http://localhost:4242/api/courses/${courseId}/assign`,
                    { studentIds: [assignTarget._id] },
                    authHeader
                );
              }
              setAssignTarget(null);
              fetchUsers();
          } catch (err) {
              console.error(err);
          }
        };


    
    return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1 p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-5xl font-bold text-gray-800 m-2.5">Student List Dashboard</h1>
          <label className="px-4 py-2 text-sm text-white bg-blue-600 rounded hover:bg-blue-700 cursor-pointer">
            Import CSV
            <input type="file" accept=".csv,.json" onChange={handleCSVImport} className="hidden" />
          </label>
        </div>

        {importMessage && <p className="text-sm text-green-600 mb-2">{importMessage}</p>}

        {loading ? (
          <p>Loading users...</p>
        ) : (
          <div className="border border-gray-300 rounded overflow-hidden">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-700">
                  <th className="text-left px-4 py-3 font-bold text-white border-r border-blue-600">ID Students</th>
                  <th className="text-left px-4 py-3 font-bold text-white border-r border-blue-600">First Name</th>
                  <th className="text-left px-4 py-3 font-bold text-white border-r border-blue-600">Last Name</th>
                  <th className="text-left px-4 py-3 font-bold text-white border-r border-blue-600">Email</th>
                  <th className="text-left px-4 py-3 font-bold text-white border-r border-blue-600">Role</th>
                  <th className="text-center px-4 py-3 font-bold text-white">Modification</th>
                </tr>
              </thead>
              <tbody>
                {users.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-gray-400">No users found (?)</td>
                  </tr>
                )}
                {users.map((u, i) => (
                  <tr key={u._id} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="px-4 py-2.5 text-gray-500 border-r border-gray-200 font-mono text-xs">{u._id}</td>
                    <td className="px-4 py-2.5 text-gray-800 border-r border-gray-200">{u.firstname}</td>
                    <td className="px-4 py-2.5 text-gray-600 border-r border-gray-200">{u.lastname}</td>
                    <td className="px-4 py-2.5 text-gray-600 border-r border-gray-200">{u.email}</td>
                    <td className="px-4 py-2.5 text-gray-600 border-r border-gray-200">{u.role}</td>
                    <td className="px-4 py-2.5 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <button onClick={() => openEdit(u)} className="px-3 py-1 text-xs text-white bg-blue-600 rounded hover:bg-blue-700">Edit</button>
                        <button onClick={() => setDeleteTarget(u)} className="px-3 py-1 text-xs text-white bg-red-600 rounded hover:bg-red-700">Delete</button>
                        <button onClick={() => openAssign(u)} className="px-3 py-1 text-xs text-white bg-green-600 rounded hover:bg-green-700">Courses</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <p className="text-xs text-gray-400 mt-2">{users.length} user{users.length !== 1 ? "s" : ""}</p>

        {editTarget && (
            <EditModal 
                title="Edit User" 
                form={editForm}  
                onChange={setEditForm} 
                onClose={() => setEditTarget(null)} 
                onSave={saveEdit} 
                saveLabel="Save"
            />
        )}

        {deleteTarget && (
            <DeleteModal 
                name={`${deleteTarget.firstname} ${deleteTarget.lastname}`} 
                onClose={() => setDeleteTarget(null)}
                onConfirm={confirmDelete} 
            />
        )}
 
        {assignTarget && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4">
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                <h2 className="font-semibold text-gray-800">
                  Assign Courses to {assignTarget.firstname} {assignTarget.lastname}
                </h2>
                <button onClick={() => setAssignTarget(null)} className="text-gray-400 hover:text-gray-600 text-xl">&times;</button>
              </div>
              <div className="px-6 py-5 space-y-2 max-h-80 overflow-y-auto">
                {allCourses.length === 0 && <p className="text-sm text-gray-400">No courses available.</p>}
                {allCourses.map((course) => (
                  <label key={course._id} className="flex items-center gap-2 text-sm text-gray-700">
                    <input
                      type="checkbox"
                      checked={selectedCourses.includes(course._id)}
                      onChange={() => toggleCourse(course._id)}
                    />
                    {course.title}
                  </label>
                ))}
              </div>
              <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-2">
                <button onClick={() => setAssignTarget(null)} className="px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50">Cancel</button>
                <button onClick={saveAssign} className="px-4 py-2 text-sm text-white bg-green-600 rounded hover:bg-green-700">Assign</button>
              </div>
            </div>
          </div>
        )}

        </div>
    </div>
    );  
}