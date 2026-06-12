import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [status, setStatus] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Connecting');

        try {
            const res = await axios.post('/api/auth/login', { email, password });
            setStatus(`Success: ${res.data.message}`);

            if (res.data.message) {
                localStorage.setItem('token', res.data.token);
                localStorage.setItem('user', JSON.stringify(res.data.user));
                console.log(res.data.user);

                if (res.data.user.role === "admin") {
                    navigate("/admin/dashboard")
                } else if (res.data.user.role === "student") {
                    navigate("/student/dashboard")
                }
            }

        } catch (err) {
            setError(err.response?.data?.message);
        }
    }

    return (
        <>
         <main className='px-4 md:px-8 min-h-screen flex flex-col items-center justify-center'>
            <div class="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8 rounded-lg bg-white border border-slate-300">
            <div class="sm:mx-auto sm:w-full sm:max-w-sm">
                <h2 class="mt-10 text-center text-2xl/9 font-bold tracking-tight text-black">Sign in to your account</h2>
            </div>

                    <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="email" className="block text-sm/6 font-medium text-black">Email address</label>
                                <div className="mt-2">
                                    <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required autoComplete="email" className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
                                </div>
                            </div>

                            <div>
                                <div className="flex items-center justify-between">
                                    <label htmlFor="password" className="block text-sm/6 font-medium text-black">Password</label>
                                    <div className="text-sm">
                                        <a href="#" className="font-semibold text-indigo-400 hover:text-indigo-300">Forgot password?</a>
                                    </div>
                                </div>
                                <div className="mt-2">
                                    <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" name="password" required autoComplete="current-password" className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
                                </div>
                            </div>

                            <div>
                                <button type="submit" className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500">Sign in</button>
                            </div>
                            {error && <p className='text-sm text-red-500 text-center'>{error}</p>}
                        </form>

                        <p className="mt-10 text-center text-sm/6 text-gray-400">
                            Not a member?
                            <a href="#" className="font-semibold text-indigo-400 hover:text-indigo-300"> Start a 14 day free trial</a>
                        </p>
                    </div>
                </div>
            </main>
        </>
    )
}
export default Login;