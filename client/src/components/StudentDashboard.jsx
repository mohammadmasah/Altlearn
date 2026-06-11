import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from './Sidebar';


// import { useState } from "react";

const generateId = () => Math.random().toString(36).slice(2, 10);

const initialStudents = [
  { id: generateId(), name: "Alice Johnson", email: "alice@example.com", course: "Tech" },
  { id: generateId(), name: "Bob Smith", email: "bob@example.com", course: "Culture" },
  { id: generateId(), name: "Carol White", email: "carol@example.com", course: "Tech" },
  { id: generateId(), name: "David Brown", email: "david@example.com", course: "Culture" },
  { id: generateId(), name: "Eva Martinez", email: "eva@example.com", course: "Tech" },
];

const emptyForm = { name: "", email: "", course: "Tech" };


function Modal({ title, onClose, onSave, form, onChange, saveLabel }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="font-semibold text-gray-800">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl leading-none">&times;</button>
        </div>
        <div className="px-6 py-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Name</label>
            <input
              autoFocus
              value={form.name}
              onChange={(e) => onChange({ ...form, name: e.target.value })}
              placeholder="Full name"
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Email</label>
            <input
              value={form.email}
              onChange={(e) => onChange({ ...form, email: e.target.value })}
              placeholder="email@example.com"
              type="email"
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Course</label>
            <select
              value={form.course}
              onChange={(e) => onChange({ ...form, course: e.target.value })}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="Tech">Tech</option>
              <option value="Culture">Culture</option>
            </select>
          </div>
        </div>
        <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onSave}
            disabled={!form.name.trim() || !form.email.trim()}
            className="px-4 py-2 text-sm text-white bg-blue-600 rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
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
          <h2 className="font-semibold text-gray-800 mb-2">Delete Student</h2>
          <p className="text-sm text-gray-500">
            Are you sure you want to delete <span className="font-medium text-gray-700">{name}</span>? This action cannot be undone.
          </p>
        </div>
        <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 text-sm text-white bg-red-600 rounded hover:bg-red-700 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default function StudentDashboard() {
  const [students, setStudents] = useState(initialStudents);
  const [addOpen, setAddOpen] = useState(false);
  const [addForm, setAddForm] = useState(emptyForm);
  const [editTarget, setEditTarget] = useState(null);
  const [editForm, setEditForm] = useState(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const openAdd = () => { setAddForm(emptyForm); setAddOpen(true); };
  const saveAdd = () => {
    if (!addForm.name.trim() || !addForm.email.trim()) return;
    setStudents((prev) => [...prev, { id: generateId(), ...addForm }]);
    setAddOpen(false);
  };

  const openEdit = (s) => { setEditTarget(s); setEditForm({ name: s.name, email: s.email, course: s.course }); };
  const saveEdit = () => {
    if (!editTarget || !editForm.name.trim() || !editForm.email.trim()) return;
    setStudents((prev) => prev.map((s) => s.id === editTarget.id ? { ...s, ...editForm } : s));
    setEditTarget(null);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    setStudents((prev) => prev.filter((s) => s.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  return (
    // <div className="w-full max-w-4xl mx-auto p-6">
    <div className='flex min-h-screen'>
        <Sidebar />
        {/*
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-semibold text-gray-800">Student List</h1>
        <button
          onClick={openAdd}
          className="px-4 py-2 text-sm text-white bg-blue-600 rounded hover:bg-blue-700 transition-colors"
        >
          + Add Student
        </button>
      </div> */}

      <div className="border border-gray-300 rounded overflow-hidden">
        {/* <Sidebar /> */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-semibold text-gray-800">Student List</h1>
        <button
          onClick={openAdd}
          className="px-4 py-2 text-sm text-white bg-blue-600 rounded hover:bg-blue-700 transition-colors"
        >
          + Add Student
        </button>
      </div>
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-blue-700 border-b border-blue-800">
              <th className="text-left px-4 py-3 font-semibold text-white border-r border-blue-600">ID</th>
              <th className="text-left px-4 py-3 font-semibold text-white border-r border-blue-600">Name</th>
              <th className="text-left px-4 py-3 font-semibold text-white border-r border-blue-600">Email</th>
              <th className="text-left px-4 py-3 font-semibold text-white border-r border-blue-600">Course</th>
              <th className="text-center px-4 py-3 font-semibold text-white">Action</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-gray-400">
                  No students found. Click "+ Add Student" to add one.
                </td>
              </tr>
            )}
            {students.map((student, i) => (
              <tr
                key={student.id}
                className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
              >
                <td className="px-4 py-2.5 text-gray-500 border-r border-gray-200 font-mono text-xs">{student.id}</td>
                <td className="px-4 py-2.5 text-gray-800 border-r border-gray-200">{student.name}</td>
                <td className="px-4 py-2.5 text-gray-600 border-r border-gray-200">{student.email}</td>
                <td className="px-4 py-2.5 border-r border-gray-200">
                  <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                    student.course === "Tech"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-purple-100 text-purple-700"
                  }`}>
                    {student.course}
                  </span>
                </td>
                <td className="px-4 py-2.5 text-center">
                  <div className="flex items-center justify-center gap-1.5">
                    <button
                      onClick={() => openEdit(student)}
                      className="px-3 py-1 text-xs text-white bg-blue-600 rounded hover:bg-blue-700 transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => setDeleteTarget(student)}
                      className="px-3 py-1 text-xs text-white bg-blue-600 rounded hover:bg-blue-800 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-gray-400 mt-2">{students.length} student{students.length !== 1 ? "s" : ""}</p>

      {addOpen && (
        <Modal
          title="Add Student"
          form={addForm}
          onChange={setAddForm}
          onClose={() => setAddOpen(false)}
          onSave={saveAdd}
          saveLabel="Add"
        />
      )}

      {editTarget && (
        <Modal
          title="Edit Student"
          form={editForm}
          onChange={setEditForm}
          onClose={() => setEditTarget(null)}
          onSave={saveEdit}
          saveLabel="Save"
        />
      )}

      {deleteTarget && (
        <DeleteModal
          name={deleteTarget.name}
          onClose={() => setDeleteTarget(null)}
          onConfirm={confirmDelete}
        />
      )}
    </div>
  );
}