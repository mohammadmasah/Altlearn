import React, { useState } from "react";
import axios from "axios";
import { HiLockClosed } from "react-icons/hi2";
import { IoWarning } from "react-icons/io5";

export default function ChangePasswordModal({ user, token, onPasswordChanged }) {
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    if (!user?.isFirstLogin) {
        return null;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (password !== confirmPassword) {
            return setError("Les mots de passe ne correspondent pas.");
        }

        if (password.length < 6) {
            return setError("Le mot de passe doit contenir au moins 6 caractères.");
        }

        setLoading(true);
        try {
            await axios.patch(
                `/api/user/${user.id}/password`,
                { password },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            onPasswordChanged();
        } catch (err) {
            setError(err.response?.data?.message || "Une erreur est survenue.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-md p-4 animate-in fade-in duration-200">

            <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden animate-in zoom-in-95 duration-200">

                <div className="bg-linear-to-br from-slate-950 to-indigo-950 p-6 text-center text-white border-b border-slate-800">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800 border border-slate-700/50 mb-3 text-indigo-400">
                        <HiLockClosed size={22} />
                    </div>
                    <h2 className="text-xl font-bold tracking-tight">Première connexion</h2>
                    <p className="text-slate-400 text-xs mt-1 max-w-xs mx-auto leading-relaxed">
                        Pour des raisons de sécurité, veuillez modifier votre mot de passe pour débloquer votre espace AltLearn.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">

                    {error && (
                        <div className="flex items-start gap-2.5 bg-rose-50 border border-rose-100 text-rose-600 p-3 rounded-xl text-xs font-medium">
                            <IoWarning size={16} className="shrink-0 mt-0.5" />
                            <p>{error}</p>
                        </div>
                    )}

                    <div className="space-y-1.5">
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                            Nouveau mot de passe
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 transition-all"
                            required
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                            Confirmez le mot de passe
                        </label>
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 transition-all"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full mt-2 py-3 px-4 rounded-xl text-sm font-semibold text-white bg-linear-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 disabled:opacity-50 shadow-lg shadow-indigo-500/20 transition-all"
                    >
                        {loading ? "Mise à jour..." : "Activer mon espace"}
                    </button>
                </form>
            </div>
        </div>
    );
}