import React, { useState } from 'react';
import { IoCartOutline, IoHeart, IoHeartOutline } from 'react-icons/io5'; // Добавил IoHeart
import { useTranslation } from 'react-i18next';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext'; // ИМПОРТ ИЗБРАННОГО

import sizni1 from '../assets/sizni1.png'
import sizni2 from '../assets/sizni2.jpg'
import sizni3 from '../assets/sizni3.webp'
import sizni4 from '../assets/sizni4.png'
import sizni5 from '../assets/sizni5.jpg'
import sizni6 from '../assets/sizni6.jpg'
import sizni7 from '../assets/sizni7.jpg'
import sizni8 from '../assets/sizni8.jpg'
import sizni9 from '../assets/sizni9.jpg'
import sizni10 from '../assets/sizni10.jpg'
import sizni11 from '../assets/sizni11.jpg'
import sizni12 from '../assets/sizni12.webp'
import sizni13 from '../assets/sizni13.png'
import sizni14 from '../assets/sizni14.jpg'
import sizni15 from '../assets/sizni15.jpg'
import sizni16 from '../assets/sizni16.png'

const initialProducts = [
  { id: 'more_a1', name: 'more.p1', image: sizni1, price: 2490100, monthlyPrice: "dan 181 570 so'm/oyga" },
  { id: 'more_a2', name: 'more.p2', image: sizni2, price: 1750000, monthlyPrice: "dan 127 604 so'm/oyga" },
  { id: 'more_a3', name: 'more.p3', image: sizni3, price: 19900000, monthlyPrice: "dan 1 451 042 so'm/oyga" },
  { id: 'more_a4', name: 'more.p4', image: sizni4, price: 2560000, monthlyPrice: "dan 186 667 so'm/oyga" },
  { id: 'more_a5', name: 'more.p5', image: sizni5, price: 5522000, monthlyPrice: "dan 402 646 so'm/oyga" },
  { id: 'more_a6', name: 'more.p6', image: sizni6, price: 239100000, monthlyPrice: "dan 6 973 750 so'm/oyga" },
  { id: 'more_a7', name: 'more.p7', image: sizni7, price: 3699000, monthlyPrice: "dan 269 719 so'm/oyga" },
  { id: 'more_a8', name: 'more.p8', image: sizni8, price: 2899000, monthlyPrice: "dan 211 385 so'm/oyga" },
  { id: 'more_a9', name: 'more.p9', image: sizni9, price: 1459000, monthlyPrice: "dan 106 385 so'm/oyga" },
  { id: 'more_a10', name: 'more.p10', image: sizni10, price: 1710000, monthlyPrice: "dan 124 688 so'm/oyga" },
  { id: 'more_a11', name: 'more.p11', image: sizni11, price: 2395000, monthlyPrice: "dan 174 635 so'm/oyga" },
  { id: 'more_a12', name: 'more.p12', image: sizni12, price: 7199000, monthlyPrice: "dan 524 927 so'm/oyga" },
];

const moreProducts = [
  { id: 'more_b1', name: 'more.p13', image: sizni13, price: 2749000, monthlyPrice: "dan 200 448 so'm/oyga" },
  { id: 'more_b2', name: 'more.p14', image: sizni14, price: 595000, monthlyPrice: "dan 43 385 so'm/oyga" },
  { id: 'more_b3', name: 'more.p15', image: sizni15, price: 1799000, monthlyPrice: "dan 131 177 so'm/oyga" },
  { id: 'more_b4', name: 'more.p16', image: sizni16, price: 1399000, monthlyPrice: "dan 101 573 so'm/oyga" },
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
            {t('more.add_to_cart')}
        </button>
      </div>
    </div>
  );
};

// Основной компонент
const More = () => {
  const { t } = useTranslation();
  const [showMore, setShowMore] = useState(false);

  const handleShowMore = () => {
    setShowMore(true);
  };

  return (
    <div className=" font-sans px-4 sm:px-8 lg:px-[50px] py-8">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t('more.title')}</h2>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {initialProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}

        {showMore && moreProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {!showMore && (
        <div className="flex justify-center mt-8">
          <button
            onClick={handleShowMore}
            className="bg-amber-200 hover:bg-amber-300 text-gray-800 font-semibold py-3 px-16 rounded-lg transition-colors w-[400px]"
          >
            {t('more.show_more')}
          </button>
        </div>
      )}
    </div>
  );
};

export default More;