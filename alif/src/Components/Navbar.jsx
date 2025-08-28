import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom'; // Убедись, что Link импортирован
import { IoReorderThree, IoSearch, IoCartOutline, IoAirplaneOutline, IoSunnyOutline, IoMoonOutline, IoClose, IoPersonCircleOutline } from "react-icons/io5";
import { CiHeart } from "react-icons/ci";
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import AuthModal from './AuthModal';
import ProfileModal from './ProfileModal';
import alif from '../assets/alif.png'
import Catalog from './Catalog';

const Navbar = () => {
    const { t, i18n } = useTranslation();
    const { user, logout } = useAuth();
    const { cartItems } = useCart();
    const { favorites } = useFavorites();
    const [isCatalogOpen, setIsCatalogOpen] = useState(false);
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);
    
    const totalItemsInCart = cartItems.reduce((total, item) => total + item.quantity, 0);

    const [theme, setTheme] = useState(localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light');

    useEffect(() => {
        const root = document.documentElement;
        if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        }
        if (isDropdownOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isDropdownOpen]);

    const handleThemeSwitch = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    const handleLangChange = (lang) => {
      i18n.changeLanguage(lang);
    };

  return (
    <>
        <div className='w-full flex items-center justify-between gap-x-6 px-[50px] py-3 sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 z-50'>
            <div className="flex items-center gap-x-6 flex-shrink-0">
                 {/* --- ВОТ ИЗМЕНЕНИЕ --- */}
                 <Link to="/" className='w-[150px] h-[50px] mt-[-100px]'>
                  <img src={alif} className='' alt="Alif Shop Logo" />
                 </Link>
                 {/* -------------------- */}
                <div className="static">
                    <button
                        onClick={() => setIsCatalogOpen(!isCatalogOpen)}
                        className='bg-[#ffbe1f] h-12 px-4 flex items-center gap-x-2 rounded-lg font-bold text-black whitespace-nowrap'>
                        {isCatalogOpen ? <IoClose size={28} /> : <IoReorderThree size={28} />}
                        <span className='text-gray-900'>{t('nav.catalog')}</span>
                    </button>
                    {isCatalogOpen && (
                        <div className="absolute top-full left-0 right-0">
                            <Catalog />
                        </div>
                    )}
                </div>
            </div>

            <div className='flex-grow min-w-0 max-w-xl'>
                <div className='flex items-center border-2 border-[#ffbe1f] h-12 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-yellow-400'>
                    <input 
                        type="text"
                        className='w-full h-full px-4 border-none outline-none text-gray-700 dark:text-gray-200 placeholder:text-gray-500 bg-transparent'
                        placeholder={t('nav.search')}
                    />
                    <button className='bg-[#ffbe1f] hover:bg-[#fccf4a] transition-colors h-full w-14 flex items-center justify-center flex-shrink-0'>
                        <IoSearch size={26} className="text-gray-900" />
                    </button>
                </div>
            </div>

            <div className="flex items-center gap-x-6 flex-shrink-0">
                <div className='flex items-center gap-x-5 text-gray-700 dark:text-gray-300'>
                    
                    <Link to="/cart" className='relative flex flex-col items-center gap-y-1 hover:text-[#ffbe1f] transition-colors'>
                        {totalItemsInCart > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                {totalItemsInCart}
                            </span>
                        )}
                        <IoCartOutline size={26} />
                        <span className='text-xs font-medium'>{t('nav.cart')}</span>
                    </Link>
                    
                   <a href="https://alifavia.uz/uz?utm_source=shop-banner-uz">
                     <button className='flex flex-col items-center gap-y-1 hover:text-[#ffbe1f] transition-colors'>
                        <IoAirplaneOutline size={26} />
                        <span className='text-xs font-medium'>{t('nav.tickets')}</span>
                    </button>
                   </a>
                   
                    <Link to="/favorites" className='relative flex flex-col items-center gap-y-1 hover:text-[#ffbe1f] transition-colors'>
                        {favorites.length > 0 && (
                            <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500"></span>
                        )}
                        <CiHeart size={26} />
                        <span className='text-xs font-medium'>{t('nav.favorites')}</span>
                    </Link>
                </div>

                {user ? (
                    <div className="relative" ref={dropdownRef}>
                        <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className='flex flex-col items-center gap-y-1 text-gray-700 dark:text-gray-300'>
                            <IoPersonCircleOutline size={28}/>
                            <span className='text-xs font-medium'>{user.name}</span>
                        </button>
                        {isDropdownOpen && (
                             <div className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-md shadow-lg py-1 z-50 border border-gray-200 dark:border-slate-700">
                                <a onClick={() => {setIsProfileModalOpen(true); setIsDropdownOpen(false);}} className="cursor-pointer block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700">{t('auth.view_profile')}</a>
                                <a onClick={() => {logout(); setIsDropdownOpen(false);}} className="cursor-pointer block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700">{t('auth.logout')}</a>
                            </div>
                        )}
                    </div>
                ) : (
                     <button onClick={() => setIsAuthModalOpen(true)} className='h-12 px-6 border-2 border-[#ffbe1f] rounded-lg font-bold text-black dark:text-white hover:bg-yellow-50 dark:hover:bg-gray-700 transition-colors whitespace-nowrap'>
                        {t('nav.login')}
                    </button>
                )}
               
               <div className='flex items-center gap-x-2 font-medium text-base'>
                 <button onClick={handleThemeSwitch} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    {theme === 'dark' ? 
                        <IoSunnyOutline className="h-5 w-5 text-yellow-400" /> : 
                        <IoMoonOutline className="h-5 w-5 text-gray-600" />
                    }
                 </button>
                 <span
                  onClick={() => handleLangChange('ru')}
                  className={`cursor-pointer ${i18n.language === 'ru' ? 'text-black dark:text-white font-bold' : 'text-gray-400 hover:text-black dark:hover:text-white'}`}
                >РУС</span>
                 <span className='text-gray-400'>/</span>
                 <span
                  onClick={() => handleLangChange('uz')}
                  className={`cursor-pointer ${i18n.language === 'uz' ? 'text-black dark:text-white font-bold' : 'text-gray-400 hover:text-black dark:hover:text-white'}`}
                >UZB</span>
               </div>
            </div>
        </div>
        {isAuthModalOpen && <AuthModal closeModal={() => setIsAuthModalOpen(false)} />}
        {isProfileModalOpen && user && <ProfileModal user={user} closeModal={() => setIsProfileModalOpen(false)} />}
    </>
  );
}

export default Navbar;