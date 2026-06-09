import axios from "axios"
import SidebarStudent from "./SidebarStudent"

export default function studentCours() {

    const user = JSON.parse(localStorage.getItem('user'));
    const token = localStorage.getItem('token')

    return (

        <div className='flex min-h-screen'>
            <SidebarStudent />
            <main className="flex-1 bg-gray-50 p-6">
                <div className="max-w-7xl mx-auto"></div>

                <h1>Student cours</h1>
                <p>{user.cours.title}</p>
            </main>
        </div>
    )
}