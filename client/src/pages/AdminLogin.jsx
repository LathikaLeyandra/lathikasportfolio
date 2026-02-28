import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { FiLock, FiMail } from 'react-icons/fi';

const AdminLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const { login, userInfo } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (userInfo) {
            navigate('/admin/dashboard');
        }
    }, [navigate, userInfo]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setErrorMsg('');

        const res = await login(email, password);

        if (res.success) {
            navigate('/admin/dashboard');
        } else {
            setErrorMsg(res.error);
            setIsLoading(false);
        }
    };

    return (
        <div className="container mx-auto px-6 lg:px-12 py-16 flex justify-center items-center min-h-[calc(100vh-200px)]">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass p-8 md:p-10 w-full max-w-md rounded-2xl shadow-xl border border-glass-border"
            >
                <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-custom flex items-center justify-center text-white text-2xl shadow-lg">
                        <FiLock />
                    </div>
                </div>

                <h1 className="text-3xl font-bold font-poppins mb-2 text-center text-gradient">Admin Access</h1>
                <p className="text-center text-text-color opacity-70 mb-8 mt-2 text-sm">Restricted Area. Authorized Personnel Only.</p>

                {errorMsg && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-500 dark:text-red-400 p-3 rounded-lg mb-6 text-sm text-center">
                        {errorMsg}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium mb-2 opacity-80" htmlFor="email">Email Address</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-color opacity-50">
                                <FiMail />
                            </div>
                            <input
                                id="email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-slate-100 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700 pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-light transition-all text-text-color"
                                placeholder="admin@example.com"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2 opacity-80" htmlFor="password">Password</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-color opacity-50">
                                <FiLock />
                            </div>
                            <input
                                id="password"
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-slate-100 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700 pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-light transition-all text-text-color"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-gradient-custom text-white font-bold py-3 px-6 rounded-lg hover:shadow-lg hover:shadow-primary-light/40 transition-all transform hover:-translate-y-1 mt-6 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex justify-center"
                    >
                        {isLoading ? (
                            <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
                        ) : (
                            'Login securely'
                        )}
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

export default AdminLogin;
