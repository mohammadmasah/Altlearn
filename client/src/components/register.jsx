import axios from 'axios';
import { useState} from 'react';
import { useNavigate } from "react-router";


const initialForm = {
    firstname: '',
    lastname: '',
    email: '',
    password: '',
    role: 'student',
};

const roleOptions = [
    { value: 'student', label: 'Student' },
    { value: 'pedagogical', label: 'Pedagogical' },
];

function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState(initialForm);
    const [error, setError] = useState('');
    const [status, setStatus] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((currentForm) => ({
            ...currentForm,
            [name]: value,
        }));
        if (value.trim().length == 0) {
            setError('This field is required.')
            console.log("test required")
        }else{
            setError('');
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setIsSubmitting(true);
        setStatus('Submitting registration...');

        if (formData.firstname.trim().length == 0 || formData.lastname.trim().length == 0 || formData.email.trim().length == 0|| formData.password.trim().length == 0) {
            setError('This field is required.')
            setIsSubmitting(false);
            return
        }

        try {
            const response = await axios.post('/api/auth/register', formData);
            setStatus(`Success: ${response.data.message}`);
            setFormData(initialForm);
            navigate('/login');
        } catch (err) {
            const message = err.response?.data?.message ?? '';
            setError(`Error: ${message}`);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className='px-4 md:px-8 min-h-screen flex flex-col items-center justify-center'>
            <div className='max-w-md w-full'>
                <div className='p-6 rounded-lg bg-white border border-slate-300 shadow-xs md:p-6'>
                    <h1 className='text-black text-center text-2xl font-bold'>Register Form</h1>

                    <form className='space-y-6 mt-10' onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor='firstname' className='mb-2 text-slate-900 font-medium text-sm inline-block dark:text-slate-50'>
                                First Name
                            </label>
                            <input
                                id='firstname'
                                name='firstname'
                                type='text'
                                placeholder='First Name'
                                value={formData.firstname}
                                onChange={handleChange}
                                className='px-3 py-2.5 text-sm rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 dark:text-black'
                            />
                        </div>

                        <div>
                            <label htmlFor='lastname' className='mb-2 text-slate-900 font-medium text-sm inline-block dark:text-slate-50'>
                                Last Name
                            </label>
                            <input
                                id='lastname'
                                name='lastname'
                                type='text'
                                placeholder='Last Name'
                                value={formData.lastname}
                                onChange={handleChange}
                                className='px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 dark:text-black'
                            />
                        </div>

                        <div>
                            <label htmlFor='email' className='mb-2 text-slate-900 font-medium text-sm inline-block dark:text-slate-50'>
                                Email
                            </label>
                            <input
                                id='email'
                                name='email'
                                type='email'
                                placeholder='Email'
                                value={formData.email}
                                onChange={handleChange}
                                className='px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 dark:text-black'
                            />
                        </div>

                        <div>
                            <label htmlFor='password' className='mb-2 text-slate-900 font-medium text-sm inline-block dark:text-slate-50'>
                                Password
                            </label>
                            <input
                                id='password'
                                name='password'
                                type='password'
                                placeholder='••••••••'
                                value={formData.password}
                                onChange={handleChange}
                                className='px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 dark:text-black'
                            />
                        </div>

                        <div className='flex flex-col gap-1.5 text-left'>
                            <label htmlFor='role' className='text-sm font-medium text-slate-900 dark:text-slate-50'>
                                Account Type
                            </label>

                            <div className='relative'>
                                <select
                                    id='role'
                                    name='role'
                                    value={formData.role}
                                    onChange={handleChange}
                                    className='px-3 py-2.5 text-sm text-black rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 dark:text-black cursor-pointer appearance-none'
                                >
                                    {roleOptions.map((option) => (
                                        <option key={option.value} value={option.value}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>

                                <div className='pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500 dark:text-slate-400'>
                                    <svg className='h-4 w-4' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M19 9l-7 7-7-7' />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        <div>
                            <button
                                type='submit'
                                disabled={isSubmitting || error}
                                className='mt-7 w-full py-2 px-3.5 text-sm rounded-md font-semibold cursor-pointer tracking-wide text-white border border-blue-600 bg-blue-600 hover:bg-blue-700 transition-all disabled:cursor-not-allowed disabled:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500'
                            >
                                {isSubmitting ? 'Submitting...' : 'Submit Register'}
                            </button>
                        </div>

                        <p className='mt-6 text-slate-900 text-sm text-center dark:text-black'>
                            Already have an account?{' '}
                            <a
                                href='/login'
                                className='text-blue-700 hover:underline ml-1 font-medium dark:text-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded'
                            >
                                Login here
                            </a>
                        </p>

                        <p className='text-sm text-slate-600 text-center'>{error}</p>
                    </form>
                </div>
            </div>
        </main>
    );
}

export default Register;