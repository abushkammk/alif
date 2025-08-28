import React from 'react';
import { IoCartOutline, IoHeart, IoHeartOutline } from 'react-icons/io5'; // Добавил IoHeart
import { useTranslation } from 'react-i18next';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext'; // ИМПОРТ ИЗБРАННОГО

import genau1 from '../assets/genau1.png'
import genau2 from '../assets/genau2.png'
import genau3 from '../assets/genau3.png'
import genau4 from '../assets/genau4.png'

const initialProducts = [
  { id: 'genau_1', name: 'genau.p1', image: genau1, price: 11990000, monthlyPrice: "dan 1 998 333 so'm/oyga" },
  { id: 'genau_2', name: 'genau.p2', image: genau2, price: 20990000, monthlyPrice: "dan 3 498 333 so'm/oyga" },
  { id: 'genau_3', name: 'genau.p3', image: genau3, price: 11990000, monthlyPrice: "dan 1 998 333 so'm/oyga" },
  { id: 'genau_4', name: 'genau.p4', image: genau4, price: 20990000, monthlyPrice: "dan 3 498 333 so'm/oyga" },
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

        <button className='bg-blue-400 w-[80px] rounded-[15px] text-white absolute bottom-3 left-3 text-sm'>0-0-6</button>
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
            {t('genau.add_to_cart')}
        </button>
      </div>
    </div>
  );
};

// Основной компонент
const Genau = () => {
  const { t } = useTranslation();
  
  return (
    <div className="font-sans px-4 sm:px-8 lg:px-[50px] py-8">
      <div className='flex'>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t('genau.title')}</h2>
        <a href="#" className="text-blue-600 dark:text-blue-400 font-semibold text-lg ml-[50px] mt-[5px]">
          {t('genau.see_all')}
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

export default Genau;