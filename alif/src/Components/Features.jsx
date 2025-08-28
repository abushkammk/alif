import React from 'react';
import { useTranslation } from 'react-i18next';

// Карточка для одной категории
const FeatureCard = ({ title, children }) => {
  const { t } = useTranslation();
  return (
    <div className="p-2">
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 ">{title}</h3>
      <p className="text-gray-700 dark:text-gray-300 text-[15px] leading-relaxed">{children}</p>
      <div className="text-blue-600 dark:text-blue-400 mt-4 flex items-center group font-medium text-[15px] ">
        <span className='cursor-pointer'>{t('features.show_all')}</span>
        <svg className="cursor-pointer w-5 h-5 ml-1 transition-transform " fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </div>
    </div>
  );
};

const Features = () => {
  const { t } = useTranslation();
  return (
    // Этот div добавит серую линию сверху
    <div className="border-t border-gray-200 dark:border-gray-700">
      <section className="bg-white dark:bg-gray-900">
        <div className="container mx-auto px-[50px] py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          <FeatureCard title={t('features.card1_title')}>
            {t('features.card1_text')}
          </FeatureCard>
          <FeatureCard title={t('features.card2_title')} >
            {t('features.card2_text')}
          </FeatureCard>
          <FeatureCard title={t('features.card3_title')}>
            {t('features.card3_text')}
          </FeatureCard>
          <FeatureCard title={t('features.card4_title')}>
            {t('features.card4_text')}
          </FeatureCard>
        </div>
      </section>
    </div>
  );
};

export default Features;