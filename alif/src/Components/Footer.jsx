import React from 'react';
import { useTranslation } from 'react-i18next';

import yandex from '../assets/yandex.png';
import instagram from '../assets/instagram.webp';
import facebook from '../assets/facebook.svg';
import telegram from '../assets/telegram.svg';
import ok from '../assets/ok.svg';
import tiktok from '../assets/tiktok.svg';

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="bg-[#2f313a] text-gray-300">
      <div className="container mx-auto px-[50px] pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          
          <div className="space-y-4 ml-[150px]">
            <h4 className="font-bold text-gray-500 dark:text-gray-400 mb-3">{t('footer.docs_title')}</h4>
            <ul className="space-y-3 text-[15px]">
              <li className="hover:text-[#ffbe1f] transition-colors cursor-pointer">{t('footer.docs_item1')}</li>
              <li className="hover:text-[#ffbe1f] transition-colors cursor-pointer">{t('footer.docs_item2')}</li>
              <li className="hover:text-[#ffbe1f] transition-colors cursor-pointer">{t('footer.docs_item3')}</li>
            </ul>
          </div>
          
          <div className="space-y-4 ml-[50px]">
            <h4 className="font-bold text-gray-500 dark:text-gray-400 mb-3">{t('footer.service_title')}</h4>
            <ul className="space-y-3 text-[15px]">
              <li className=" hover:text-[#ffbe1f] cursor-pointer">{t('footer.service_item1')}</li>
              <li className=" hover:text-[#ffbe1f] cursor-pointer">{t('footer.service_item2')}</li>
              <li className=" hover:text-[#ffbe1f] cursor-pointer">{t('footer.service_item3')}</li>
              <li className=" hover:text-[#ffbe1f] cursor-pointer">{t('footer.service_item4')}</li>
            </ul>
          </div>
          
          <div className="space-y-4 col-span-2 sm:col-span-1 ml-[50px]">
            <h4 className="font-bold text-gray-500 dark:text-gray-400 mb-3">{t('footer.catalog_title')}</h4>
            <ul className="space-y-3 text-[15px]">
              <li className='hover:text-[#ffbe1f] cursor-pointer'>{t('footer.catalog_item1')}</li>
              <li className='hover:text-[#ffbe1f] cursor-pointer'>{t('footer.catalog_item2')}</li>
              <li className='hover:text-[#ffbe1f] cursor-pointer'>{t('footer.catalog_item3')}</li>
              <li className='hover:text-[#ffbe1f] cursor-pointer'>{t('footer.catalog_item4')}</li>
              <li className='hover:text-[#ffbe1f] cursor-pointer'>{t('footer.catalog_item5')}</li>
            </ul>
          </div>

          <div className="col-span-2 space-y-8 ml-[150px]">
            <div>
              <h4 className="font-bold text-gray-500 dark:text-gray-400 mb-3">{t('footer.social_title')}</h4>
              <div className="flex space-x-3">
               <img src={instagram} alt="Instagram" />
               <img src={facebook} alt="Facebook" />
               <img src={telegram} alt="Telegram" />
               <img src={ok} alt="Odnoklassniki" />
               <img src={tiktok} alt="TikTok" />
              </div>
            </div>
            <div>
              <h4 className="font-bold text-gray-500 dark:text-gray-400 mb-2">{t('footer.info_title')}</h4>
              <span href="#" className="text-lg hover:text-[#ffbe1f] block cursor-pointer font-medium group">@alifshop_uz <span className="text-gray-400 group-hover:text-[#ffbe1f] transition-colors">&rsaquo;</span></span>
              <span href="tel:+998555121212" className="text-lg hover:text-[#ffbe1f] cursor-pointer block font-medium group">+998 555 12 12 12 <span className="text-gray-400 group-hover:text-[#ffbe1f] transition-colors">&rsaquo;</span></span>
            </div>
          </div>
        </div>
        
        <hr className="border-gray-700 dark:border-gray-600 my-8" />
        
        <div className="flex flex-col sm:flex-row justify-between items-center text-center">
          <p className="text-[15px] text-gray-400 dark:text-gray-300 mb-4 sm:mb-0">{t('footer.copyright')}</p>
          <div className="relative">
            <img src={yandex} className='w-[80px] h-[30px] rounded-[5px] cursor-pointer' alt="Yandex" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;