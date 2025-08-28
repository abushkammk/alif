import React from 'react';
import { useTranslation } from 'react-i18next';
import { IoClose } from 'react-icons/io5';

const ProfileModal = ({ user, closeModal }) => {
    const { t } = useTranslation();

    return (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center" onClick={closeModal}>
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-md p-8 relative" onClick={(e) => e.stopPropagation()}>
                <button onClick={closeModal} className="absolute top-4 right-4 text-gray-400 hover:text-black dark:hover:text-white">
                    <IoClose size={28}/>
                </button>
                
                <h2 className="text-2xl font-bold text-center mb-6 text-black dark:text-white">{t('auth.profile_title')}</h2>

                <div className="space-y-4">
                    <div>
                        <p className="text-sm font-bold text-gray-700 dark:text-gray-300">{t('auth.name')}</p>
                        <p className="text-lg text-black dark:text-white">{user.name}</p>
                    </div>
                     <div>
                        <p className="text-sm font-bold text-gray-700 dark:text-gray-300">{t('auth.email')}</p>
                        <p className="text-lg text-black dark:text-white">{user.email}</p>
                    </div>
                     <div>
                        <p className="text-sm font-bold text-gray-700 dark:text-gray-300">{t('auth.password')}</p>
                        <p className="text-lg text-black dark:text-white tracking-widest">**********</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileModal;