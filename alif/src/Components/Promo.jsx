import React from 'react';
import { useTranslation } from 'react-i18next';

import tel from '../assets/tel.webp';
import qr from '../assets/qr.webp';
import google from '../assets/google.png';
import apple from '../assets/apple.png';
import appgal from '../assets/appgal.png';

const Promo = () => {
  const { t } = useTranslation();
  return (
    // Обертка для всей секции, чтобы задать отступы сверху и снизу
    <div className="w-full h-[300px]">
      <div className="container mx-auto bg-gray-50 dark:bg-gray-800  flex items-center justify-center gap-x-12 px-12 py-6">
          
        {/* 1. КОЛОНКА С ТЕЛЕФОНОМ */}
        <div className="flex-shrink-0"> 
          <img 
            src={tel}
            alt={t('promo.alt_phone')} 
            className="w-[300px] mt-[-38px]  ml-[100px]" 
          />
        </div>

        {/* 2. КОЛОНКА С КОНТЕНТОМ */}
        <div className="flex items-center justify-between flex-grow">
          
          {/* Блок с текстом и кнопками */}
          <div className="max-w-md ml-[150px]">
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              {t('promo.title')}
            </h1>
            <p className="text-gray-600 dark:text-gray-300 text-base mb-6">
              {t('promo.subtitle')}
            </p>
            <div className="flex space-x-3">
              <button className='w-[130px] h-[50px] cursor-pointer'><img src={google} alt="Google Play"  /></button>
              <button className='w-[130px] h-[50px] cursor-pointer mt-[-10px]'><img src={apple} alt="App Store" className='w-full h-[70px]' /></button>
              <button className='w-[130px] h-[50px] cursor-pointer bg-none border-none'><img src={appgal} alt="AppGallery"  /></button>
            </div>
          </div>

          {/* Блок с QR-кодом */}
          <div className="flex flex-col items-center text-center ml-8">
            <img 
              src={qr}
              alt={t('promo.alt_qr')}
              className="w-32 h-32" 
            />
            <p className="text-gray-600 dark:text-gray-300 max-w-[150px] mt-2 text-sm font-bold">
              {t('promo.qr_text')}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Promo;