import axios from 'axios';
import { useEffect } from 'react';
import { useState} from 'react'
import Sidebar from './Sidebar';
import { HiUserAdd, HiAcademicCap, HiUserCircle } from "react-icons/hi";
import { MdOutlinePendingActions } from "react-icons/md";


function DashVerifyRequist() {
    const [users, setUsers] = useState([]);

    const token = localStorage.getItem("token");
    const authHeader = {headers: {Authorization:`Bearer ${token}`} };


    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await axios.get("http://localhost:4242/api/admin/pending-users", authHeader);
                // it's an array
                setUsers(Array.isArray(res.data) ? res.data : res.data.users || []);
            } catch (error) {
                console.error(error);
                setUsers([]);
            }
        };
        fetchUsers();
    }, []);

    const approveUser = async (id) => {
        try {
            // await axios.patch(`/api/admin/approve/${id}`);
            await axios.patch(`http://localhost:4242/api/admin/approve/${id}`, {}, authHeader);

            setUsers(
                users.filter(
                    (user) => user._id !== id
                )
            );

        } catch (error) {
            console.error(error);
        }
    }

    const rejectUser = async (id) => {
        try {
            await axios.patch(`http://localhost:4242/api/admin/reject/${id}`, {}, authHeader);
            setUsers(
                users.filter(
                    (user) => user._id !== id
                )
            );

            console.log("User rejected");
            
        } catch (error) {
            console.error(error);
            
        }
    }

    const students = users.filter((user) => user.role === "student");
    const educationals = users.filter((user) => user.role === "admin");

    return (
            <div className='flex min-h-screen'>
            <Sidebar />
        <main className="flex-1 bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto">

            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-blue-50">
                        <HiUserAdd className="text-blue-700" size={22} />
                    </div>
                    <h1 className="text-2xl font-semibold text-gray-800">Registration Requests</h1>
                </div>

                <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-500">
                <MdOutlinePendingActions size={20}/>
                <span>Pending Review</span>
                <span className="bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full px-2 py-0.5 border border-yellow-200">
                    {users.length}
                </span>
                </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">

                    {/*Student */}
                <div>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="flex font-semibold text-gray-800 text-lg"><HiAcademicCap size={27} style={{ color: "#185FA5" }} />
                    Students 
                    </h2>
                    <span className="bg-blue-100 text-blue-700 text-xs font-medium rounded-full px-3 py-1">
                    {students.length}
                    </span>
                    
                </div>

                <div className="space-y-3">
                    {students.map((user) => (
                    <div
                        key={user._id}
                        className="bg-white border border-gray-200 rounded-xl px-5 py-4 hover:border-gray-300 transition-colors"
                    >
                        <p className="text-sm font-medium text-gray-800">
                        {user.firstname} {user.lastname.toUpperCase()}
                        </p>

                        <p className="text-xs text-gray-400 mt-1">
                        {user.email}
                        </p>

                        <span className="mt-2 inline-block text-xs bg-blue-50 text-blue-700 border border-blue-100 rounded-full px-2.5 py-0.5">
                        {user.role}
                        </span>

                        <div className="flex gap-2 mt-4">
                        <button
                            onClick={() => approveUser(user._id)}
                            className="flex-1 text-sm px-3 py-2 rounded-lg border border-green-500 text-green-600 hover:bg-green-500 hover:text-white transition-colors"
                        >
                            ✓ Approve
                        </button>

                        <button
                            onClick={() => rejectUser(user._id)}
                            className="flex-1 text-sm px-3 py-2 rounded-lg border border-red-400 text-red-500 hover:bg-red-500 hover:text-white transition-colors"
                        >
                            ✕ Reject
                        </button>
                        </div>
                    </div>
                    ))}
                </div>
                </div>

                {/* Educational */}
                <div>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="flex font-semibold text-gray-800 text-lg"><HiUserCircle size={28} style={{ color: "#A32D2D" }} />
                    Educational
                    </h2>

                    <span className="bg-purple-100 text-purple-700 text-xs font-medium rounded-full px-3 py-1">
                    {educationals.length}
                    </span>
                </div>

                <div className="space-y-3">
                    {educationals.map((user) => (
                    <div
                        key={user._id}
                        className="bg-white border border-gray-200 rounded-xl px-5 py-4 hover:border-gray-300 transition-colors"
                    >
                        <p className="text-sm font-medium text-gray-800">
                        {user.firstname} {user.lastname.toUpperCase()}
                        </p>

                        <p className="text-xs text-gray-400 mt-1">
                        {user.email}
                        </p>

                        <span className="mt-2 inline-block text-xs bg-purple-50 text-purple-700 border border-purple-100 rounded-full px-2.5 py-0.5">
                        {user.role}
                        </span>

                        <div className="flex gap-2 mt-4">
                        <button
                            onClick={() => approveUser(user._id)}
                            className="flex-1 text-sm px-3 py-2 rounded-lg border border-green-500 text-green-600 hover:bg-green-500 hover:text-white transition-colors"
                        >
                            ✓ Approve
                        </button>

                        <button
                            onClick={() => rejectUser(user._id)}
                            className="flex-1 text-sm px-3 py-2 rounded-lg border border-red-400 text-red-500 hover:bg-red-500 hover:text-white transition-colors"
                        >
                            ✕ Reject
                        </button>
                        </div>
                    </div>
                    ))}
                </div>
                </div>

            </div>

            {users.length === 0 && (
                <div className="mt-10 text-center py-16 bg-white rounded-xl border border-gray-200 text-gray-400 text-sm">
                No pending requests
                </div>
            )}

            </div>
        </main>
        </div>
        );

}
export default DashVerifyRequist