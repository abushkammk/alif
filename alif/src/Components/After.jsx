import React from 'react';
import { FaAngleDown } from "react-icons/fa";
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom'; // <-- 1. Импортируем Link

const After = () => {
  const { t } = useTranslation();

  return (
    <nav className="ml-[80px]">
      <ul className="flex items-center gap-x-8 list-none p-0 m-0">

        <li>
          {/* 2. Заменяем <a> на <Link> и добавляем атрибут to */}
          <Link to="/smartphones-and-gadgets" className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors duration-300 group relative py-2 text-base">
            <span>{t('categories.smartphones')}</span>
            <span className="absolute bottom-0 left-0 block h-0.5 w-full bg-black dark:bg-gray-300 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-in-out"></span>
          </Link>
        </li>

        <li>
          <a className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors duration-300 group relative py-2 text-base">
            <span>{t('categories.laptops')}</span>
            <span className="absolute bottom-0 left-0 block h-0.5 w-full bg-black dark:bg-gray-300 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-in-out"></span>
          </a>
        </li>

        <li>
          <a className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors duration-300 group relative py-2 text-base">
            <span>{t('categories.tv')}</span>
            <span className="absolute bottom-0 left-0 block h-0.5 w-full bg-black dark:bg-gray-300 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-in-out"></span>
          </a>
        </li>

        <li>
          <a className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors duration-300 group relative py-2 text-base">
            <span>{t('categories.audio')}</span>
            <span className="absolute bottom-0 left-0 block h-0.5 w-full bg-black dark:bg-gray-300 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-in-out"></span>
          </a>
        </li>

        <li>
          <a className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors duration-300 group relative py-2 text-base">
            <span>{t('categories.transport')}</span>
            <span className="absolute bottom-0 left-0 block h-0.5 w-full bg-black dark:bg-gray-300 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-in-out"></span>
          </a>
        </li>
        
        <li>
          <a className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors duration-300 group relative py-2 text-base">
            <span>{t('categories.home_appliances')}</span>
            <span className="absolute bottom-0 left-0 block h-0.5 w-full bg-black dark:bg-gray-300 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-in-out"></span>
          </a>
        </li>

        <li>
          <a className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors duration-300 group relative py-2 text-base">
            <span>{t('categories.kitchen_appliances')}</span>
            <span className="absolute bottom-0 left-0 block h-0.5 w-full bg-black dark:bg-gray-300 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-in-out"></span>
          </a>
        </li>
        
        <li>
          <a className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors duration-300 group relative py-2 text-base">
            <span>{t('categories.beauty')}</span>
            <span className="absolute bottom-0 left-0 block h-0.5 w-full bg-black dark:bg-gray-300 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-in-out"></span>
          </a>
        </li>

       
        <li >
          <a className="py-2 text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white">
            <span className='flex gap-2 cursor-pointer'>{t('categories.more')}<FaAngleDown className='mt-[6px]'/></span>
          </a>
        </li>
        
      </ul>
    </nav>
  );
};

export default After;