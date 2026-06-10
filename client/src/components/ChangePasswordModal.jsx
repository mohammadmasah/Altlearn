import axios from "axios";
import { useState } from "react";



export default function ChangePasswordModal() {
    const user = JSON.parse(localStorage.getItem('user'));
    const token = localStorage.getItem('token')
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');

    if (!user.isFirstLogin) {
        return null
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            return setError('le mot de passe ne correspond pas')
        };

        try {
            await axios.patch(`/api/user/${user.id}/password`,
                { password },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            localStorage.setItem('user', JSON.stringify({ ...user, isFirstLogin: false }));
            window.location.reload();

        } catch (err) {
            setError(err.response?.data?.message);
        }
    };


    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label>Nouveau mot de passe</label>
                <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required></input>

                <label>Confirmez votre mot de passe</label>
                <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required></input>

                <button type="submit">Valider</button>
            </form>
        </div>
    )
}