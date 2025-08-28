import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { IoClose } from 'react-icons/io5';
import { useAuth } from '../context/AuthContext';

const AuthModal = ({ closeModal }) => {
    const { t } = useTranslation();
    const [isLoginView, setIsLoginView] = useState(true);
    const { login } = useAuth();
    
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleAuth = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        
        // <-- ВОТ ИЗМЕНЕНИЕ
        const endpoint = isLoginView ? '/api/auth/login' : '/api/auth/signup'; 
        const payload = isLoginView ? { email, password } : { name, email, password };

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Что-то пошло не так');
            }

            if(isLoginView) {
                login(data.token);
                closeModal();
            } else {
                setSuccess(t('auth.signup_success'));
                setIsLoginView(true);
            }

        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center" onClick={closeModal}>
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-md p-8 relative" onClick={(e) => e.stopPropagation()}>
                <button onClick={closeModal} className="absolute top-4 right-4 text-gray-400 hover:text-black dark:hover:text-white">
                    <IoClose size={28}/>
                </button>
                
                <h2 className="text-2xl font-bold text-center mb-2 text-black dark:text-white">{isLoginView ? t('auth.login_title') : t('auth.signup_title')}</h2>
                <p className="text-center text-gray-500 dark:text-gray-400 mb-6">{isLoginView ? t('auth.login_subtitle') : t('auth.signup_subtitle')}</p>

                <form onSubmit={handleAuth}>
                    {!isLoginView && (
                         <div className="mb-4">
                            <label className="block text-sm font-bold mb-2 text-gray-700 dark:text-gray-300" htmlFor="name">{t('auth.name')}</label>
                            <input required type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} className="w-full h-12 px-4 rounded-lg bg-gray-100 dark:bg-slate-700 border-transparent focus:border-yellow-400 focus:ring-yellow-400"/>
                        </div>
                    )}
                    <div className="mb-4">
                        <label className="block text-sm font-bold mb-2 text-gray-700 dark:text-gray-300" htmlFor="email">{t('auth.email')}</label>
                        <input required type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full h-12 px-4 rounded-lg bg-gray-100 dark:bg-slate-700 border-transparent focus:border-yellow-400 focus:ring-yellow-400"/>
                    </div>
                    <div className="mb-6">
                         <label className="block text-sm font-bold mb-2 text-gray-700 dark:text-gray-300" htmlFor="password">{t('auth.password')}</label>
                        <input required type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full h-12 px-4 rounded-lg bg-gray-100 dark:bg-slate-700 border-transparent focus:border-yellow-400 focus:ring-yellow-400"/>
                    </div>
                    {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
                    {success && <p className="text-green-500 text-sm text-center mb-4">{success}</p>}
                    <button type="submit" className="w-full bg-[#ffbe1f] h-12 rounded-lg font-bold text-black hover:bg-yellow-400 transition-colors">
                        {isLoginView ? t('auth.login_button') : t('auth.signup_button')}
                    </button>
                </form>

                <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
                    {isLoginView ? t('auth.no_account') : t('auth.has_account')}
                    <span onClick={() => { setIsLoginView(!isLoginView); setError(''); setSuccess(''); }} className="font-bold text-yellow-500 hover:underline cursor-pointer ml-1">
                       {isLoginView ? t('auth.signup_link') : t('auth.login_link')}
                    </span>
                </p>
            </div>
        </div>
    );
};

export default AuthModal;