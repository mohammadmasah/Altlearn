import { Link, useNavigate } from "react-router-dom";
import { MdGroups, MdDashboard } from "react-icons/md";
import { SiN8N } from "react-icons/si";
import { HiAcademicCap } from "react-icons/hi";
import { HiShieldCheck } from "react-icons/hi2";
import { CiLogout } from "react-icons/ci";


function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    navigate("/login")
  }
  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen">
      <div className="flex flex-col items-center justify-center py-8 px-6 border-b border-slate-800/60">
        <div className="flex items-center gap-2 select-none tracking-tight">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-blue-500 to-indigo-600 shadow-md shadow-blue-500/20">
            <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.174L10.74 3.7a1.665 1.665 0 012.52 0l6.48 6.474m-16.48 0L10.74 16.65a1.665 1.665 0 002.52 0l6.48-6.474M4.26 10.174h15.48" />
            </svg>
          </div>
          <span className="text-2xl font-black text-white">
            Alt
            <span className="bg-linear-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent ml-0.5">
              Learn
            </span>
          </span>
        </div>
        <span className="mt-1.5 text-[8px] font-medium tracking-[0.2em] text-slate-500 uppercase">
          Learn Modern, Future Modern
        </span>
      </div>

      <nav className="p-4 space-y-2">
        <div className="flex py-4 rounded-lg hover:bg-slate-800 gap-2">
          <MdDashboard size={24} className="" />
          <Link
            to="/admin/dashboard"
          >
            Dashboard
          </Link>
        </div>

        <div className="flex py-3 rounded-lg hover:bg-slate-800 gap-2">
          <MdGroups size={24} />
          <Link
            to="/admin/dashverifyrequist"
            className=""
          >
            Approval System
          </Link>
        </div>


        <div className="flex py-3 rounded-lg hover:bg-slate-800 gap-3">
          <SiN8N size={24} />
          <Link
            to="/admin/courses"
          >
            Courses
          </Link>
        </div>

        <div className="flex py-3 rounded-lg hover:bg-slate-800 gap-3">
          <HiAcademicCap size={24} />

          <Link
            to="/admin/students"
          >
            Students
          </Link>
        </div>

        <div className="flex py-3 rounded-lg hover:bg-slate-800 gap-3">
          <HiShieldCheck size={24} />

          <Link
            to="/admin/admins"
          >
            Admins
          </Link>
        </div>

        <div className="flex py-3 rounded-lg hover:bg-slate-800 gap-3">
          <CiLogout size={24} />

          <Link
            to="/login" onClick={logout}
          >
            Log out
          </Link>
        </div>
      </nav>
    </aside>
  );
}

export default Sidebar;