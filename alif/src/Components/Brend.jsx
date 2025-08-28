import React from 'react';
import { HiOutlineSquares2X2 } from "react-icons/hi2";
import { useTranslation } from 'react-i18next'; // Добавил импорт

// Массив с названиями брендов для удобства
const brands = [
  'Shivaki', 'Artel', 'Samsung', 'Avalon', 'Xiaomi', 'LG', 'Apple', 'Philips',
  'Bosch', 'Premier', 'Oppo', 'Huawei', 'Asus', 'Realme', 'Tecno', 'Honor'
];

import brend1 from '../assets/brend1.png';
import brend2 from '../assets/brend2.png';
import brend3 from '../assets/brend3.png';
import brend4 from '../assets/brend4.png';
import brend5 from '../assets/brend5.png';
import brend6 from '../assets/brend6.png';
import brend7 from '../assets/brend7.png';
import brend8 from '../assets/brend8.png';
import brend9 from '../assets/brend9.png';
import brend10 from '../assets/brend10.png';    
import brend11 from '../assets/brend11.png';
import brend12 from '../assets/brend12.png';
import brend13 from '../assets/brend13.png';
import brend14 from '../assets/brend14.png';
import brend15 from '../assets/brend15.png';
import brend16 from '../assets/brend16.png';


const brandData = [
    { name: 'Shivaki', logo: brend1 },
    { name: 'Artel', logo: brend2 },
    { name: 'Samsung', logo: brend3 },
    { name: 'Avalon', logo: brend4 },
    { name: 'Xiaomi', logo: brend5 },
    { name: 'LG', logo: brend6 },
    { name: 'Apple', logo: brend7 },
    { name: 'Philips', logo: brend8 },
    { name: 'Bosch', logo: brend9 },
    { name: 'Premier', logo: brend10 },
    { name: 'Oppo', logo: brend11 },
    { name: 'Huawei', logo: brend12 },
    { name: 'Asus', logo: brend13 },
    { name: 'Realme', logo: brend14 },
    { name: 'Tecno', logo: brend15 },
    { name: 'Honor', logo: brend16 },
]


const Brend = () => {
  const { t } = useTranslation(); // Добавил hook
  return (
    <div className="font-sans px-[50px] py-8">
      {/* --- Заголовок --- */}
      <div className="flex  items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
          {t('brend.title')}
        </h2>
        <a href="#" className="text-blue-600 dark:text-blue-400 font-semibold ml-[15px] text-2xl`">
          {t('brend.see_all')} &gt;
        </a>
      </div>

      {/* --- Сетка с брендами --- */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-5">
        {brandData.map((brand, index) => (
          <div key={index} className="flex flex-col items-center justify-center text-center group cursor-pointer">
            {/* Контейнер для фото бренда */}
            <div className="bg-gray-50 dark:bg-gray-800 flex items-center justify-center w-full h-28 rounded-lg mb-3 p-2">
              <img src={brand.logo} alt={brand.name} className="h-[100px] w-full object-contain" />
            </div>
            <p className="text-sm text-gray-800 dark:text-gray-300">{brand.name}</p>
          </div>
        ))}
      </div>

      {/* --- Кнопка --- */}
      <div className="flex justify-center mt-8">
        <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold h-[50px] w-[500px] rounded-lg flex items-center gap-2 transition-colors">
          <span className="flex items-center gap-2 ml-[180px]"> 
            <HiOutlineSquares2X2  size={20}/>
            {t('brend.go_to_catalog')}
          </span>
        </button>
      </div>
    </div>
  );
};

export default Brend;