import React from 'react';
import { IoCartOutline, IoHeart, IoHeartOutline } from 'react-icons/io5'; // Добавил IoHeart
import { useTranslation } from 'react-i18next';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext'; // ИМПОРТ ИЗБРАННОГО

import genau5 from '../assets/genau5.jpg'
import genau6 from '../assets/genau6.jpg'
import genau7 from '../assets/genau7.jpg'
import genau8 from '../assets/genau8.jpg'
import genau9 from '../assets/genau9.jpg' 
import genau10 from '../assets/genau10.jpg'

const initialProducts = [
    { id: 'genau2_1', name: 'genau2.p1', image: genau5, price: 2399000, monthlyPrice: "dan 399 833 so'm/oyga", discount: "-45%" },
    { id: 'genau2_2', name: 'genau2.p2', image: genau6, price: 1799000, monthlyPrice: "dan 299 833 so'm/oyga", discount: "-40%" },
    { id: 'genau2_3', name: 'genau2.p3', image: genau7, price: 2795000, monthlyPrice: "dan 465 833 so'm/oyga", discount: "-45%" },
    { id: 'genau2_4', name: 'genau2.p4', image: genau8, price: 2295000, monthlyPrice: "dan 382 500 so'm/oyga", discount: "-46%" },
    { id: 'genau2_5', name: 'genau2.p5', image: genau9, price: 2899000, monthlyPrice: "dan 483 167 so'm/oyga", discount: "-52%" },
    { id: 'genau2_6', name: 'genau2.p6', image: genau10, price: 2299000, monthlyPrice: "dan 383 167 so'm/oyga", discount: "-41%" },
];


// Компонент карточки товара
const ProductCard = ({ product }) => {
  const { t } = useTranslation();
  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites(); // <-- Получаем функции избранного
  const favorite = isFavorite(product.id); // <-- Проверяем, в избранном ли товар

  const numericPrice = typeof product.price === 'string' ? parseFloat(product.price.replace(/ so'm/g, '').replace(/\s/g, '')) : product.price;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl flex flex-col group">
      <div className="relative bg-gray-50 dark:bg-gray-700 p-4 rounded-t-xl">
        <img src={product.image} alt={t(product.name)} className="w-full h-44 object-contain" />
        <button 
          onClick={() => toggleFavorite(product)} // <-- Обработчик клика
          className="absolute top-3 right-3 bg-white/80 dark:bg-gray-900/70 p-2 rounded-full transition-all duration-300">
          {favorite ? (
            <IoHeart className="h-5 w-5 text-red-500" />
          ) : (
            <IoHeartOutline className="h-5 w-5 text-gray-500 dark:text-gray-400" />
          )}
        </button>

        {product.discount && (
          <div className="absolute bottom-3 left-3 bg-red-500 text-white text-sm font-semibold px-4 py-2 rounded-full">
              {product.discount}
          </div>
        )}
        
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <p className="text-gray-800 dark:text-gray-200 text-sm mb-3 h-10 overflow-hidden">{t(product.name)}</p>
        <div className="flex-grow">
          <div className="bg-[#FFF8E1] dark:bg-yellow-900/50 border border-[#FFECB3] dark:border-yellow-800/60 text-yellow-900 dark:text-yellow-200 text-xs font-semibold px-2 py-1 rounded-lg inline-block mb-3">
            {product.monthlyPrice}
          </div>
          <p className="text-black dark:text-white font-bold text-lg">{numericPrice.toLocaleString()} сум</p>
        </div>
        <button 
            onClick={() => addToCart({ ...product, price: numericPrice })}
            className="w-full bg-yellow-500 hover:bg-amber-300 text-black font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-colors">
            <IoCartOutline className="mr-2" size={22} />
            {t('genau2.add_to_cart')}
        </button>
      </div>
    </div>
  );
};

// Основной компонент
const Genau2 = () => {
  const { t } = useTranslation();
  
  return (
    <div className="font-sans px-4 sm:px-8 lg:px-[50px] py-8">
      <div className='flex'>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t('genau2.title')}</h2>
        <a href="#" className="text-blue-600 dark:text-blue-400 font-semibold text-lg ml-[50px] mt-[5px]">
            {t('genau2.see_all')}
        </a>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {initialProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Genau2;