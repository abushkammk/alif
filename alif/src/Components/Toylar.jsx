import React from 'react';
import { IoCartOutline, IoHeart, IoHeartOutline } from 'react-icons/io5'; // Добавил IoHeart
import { useTranslation } from 'react-i18next';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext'; // ИМПОРТ ИЗБРАННОГО

import toylar1 from '../assets/toylar1.jpg'
import toylar2 from '../assets/toylar2.png'
import toylar3 from '../assets/toylar3.png'
import toylar4 from '../assets/toylar4.png'
import toylar5 from '../assets/toylar5.png'
import toylar6 from '../assets/toylar6.jpg'

const initialProducts = [
   { id: 'toylar_1', name: 'toylar.p1', image: toylar1, price: 1379000, discount: '-31%', oldPrice: "2 000 000 so'm", monthlyPrice: "dan 100 552 so'm/oyga" },
   { id: 'toylar_2', name: 'toylar.p2', image: toylar2, price: 2999000, discount: '-16%', oldPrice: "3 599 000 so'm", monthlyPrice: "dan 218 677 so'm/oyga" },
   { id: 'toylar_3', name: 'toylar.p3', image: toylar3, price: 699000, discount: '-22%', oldPrice: "899 000 so'm", monthlyPrice: "dan 50 969 so'm/oyga" },
   { id: 'toylar_4', name: 'toylar.p4', image: toylar4, price: 259000, discount: '-16%', oldPrice: "310 800 so'm", monthlyPrice: "dan 18 885 so'm/oyga" },
   { id: 'toylar_5', name: 'toylar.p5', image: toylar5, price: 205000, discount: '-16%', oldPrice: "246 000 so'm", monthlyPrice: "dan 14 948 so'm/oyga" },
   { id: 'toylar_6', name: 'toylar.p6', image: toylar6, price: 679000, discount: '-16%', oldPrice: "814 800 so'm", monthlyPrice: "dan 49 510 so'm/oyga" },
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
          <div className="bg-[#FFF8E1] dark:bg-yellow-900/50 border border-[#FFECB3] dark:border-yellow-800/60 text-yellow-900 dark:text-yellow-200 text-xs font-semibold px-2 py-1 rounded-lg inline-block mb-2">
            {product.monthlyPrice}
          </div>
          
          {product.oldPrice && (
              <p className="text-gray-400 dark:text-gray-500 line-through text-xs">{product.oldPrice}</p>
          )}
          
          <p className="text-black dark:text-white font-bold text-lg">{numericPrice.toLocaleString()} сум</p>
        </div>
        <button 
            onClick={() => addToCart({ ...product, price: numericPrice })}
            className="mt-2 w-full bg-yellow-500 hover:bg-amber-300 text-black font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-colors">
          <IoCartOutline className="mr-2" size={22} />
          {t('toylar.add_to_cart')}
        </button>
      </div>
    </div>
  );
};

// Основной компонент
const Toylar = () => {
  const { t } = useTranslation();
  return (
    <div className="font-sans px-4 sm:px-8 lg:px-[50px] py-8">
      <div className='flex items-center mb-6'>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t('toylar.title')}</h2>
        <a href="#" className="text-blue-600 dark:text-blue-400 font-semibold text-lg ml-6 whitespace-nowrap">
          {t('toylar.see_all')}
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

export default Toylar;