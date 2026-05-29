import axios from 'axios';
import { useState } from "react";

function Register () {
    const [firstname, setFirstName] = useState('');
    const [lastname, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('renter');
    const [status, setStatus] = useState('');
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Shipment in progress...');
    
        try {
            const res = await axios.post('http://127.0.0.1:4242/register',{
                firstname,
                lastname,
                email,
                password,
                role
            });
            setStatus(`Success: ${res.data.message}`);
        } catch (err){
            if (err.response && err.response.data) {
                setStatus(`Error: ${err.response.data.message}`)
            }else{
                setStatus("Error: Could not connect to the server.")
            }
            setStatus(`Error: ${err.response?.data.message}`);
    }
    
}
    return (
        <>
        <main>
            <h1>Register From</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder='First Name' value={firstname} onChange={(e) => setFirstName(e.target.value)}/>
                <input type="text" placeholder='Last Name' value={lastname} onChange={(e) => setLastName(e.target.value)}/>
                <input type="text" placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} />
                <input type="password" placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} />
                <label htmlFor="role">You are :</label>
                <select id="role" value={role} onChange={(e) => setRole(e.target.value)}>
                    <option value="student"></option>
                    <option value="pedagogical"></option>
                </select>
                <button type='submit'>Submit Register</button>
            </form>
            <p>Status: {status}</p>
        </main>
        </>
    );
}
export default Register;