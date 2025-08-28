import React from 'react';
import { IoCartOutline } from 'react-icons/io5';
import { useTranslation } from 'react-i18next';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext'; // ИМПОРТ ИЗБРАННОГО
import { IoHeart, IoHeartOutline } from 'react-icons/io5'; // Импорт пустой и полной иконки

import bozor1 from '../assets/bozor1.png'
import bozor2 from '../assets/bozor2.png'
import bozor3 from '../assets/bozor3.jpg'
import bozor4 from '../assets/bozor4.jpg'
import bozor5 from '../assets/bozor5.png'
import bozor6 from '../assets/bozor6.jpg'

const productData = [
  {
    id: 'bozor_infinix_hot_50',
    name: "products.infinix_hot_50",
    image: bozor1,
    price: 1789000,
    discount: "-24%",
    promoTag: "ajoyib narx",
    monthlyPrice: "dan 130 448 so'm/oyga",
    oldPrice: "2 360 000 so'm",
    newPrice: "1 789 000 so'm",
  },
  {
    id: 'bozor_asus_vivobook',
    name: "products.asus_vivobook",
    image: bozor2,
    price: 2499000,
    discount: "-28%",
    promoTag: "+Windows",
    monthlyPrice: "dan 182 219 so'm/oyga",
    oldPrice: "3 499 000 so'm",
    newPrice: "2 499 000 so'm",
  },
  {
    id: 'bozor_samsung_s25',
    name: "products.samsung_s25",
    image: bozor3,
    price: 14998000,
    discount: "-18%",
    promoTag: "+Power Bank",
    monthlyPrice: "dan 1 093 604 so'm/oyga",
    oldPrice: "18 300 000 so'm",
    newPrice: "14 998 000 so'm",
  },
  {
    id: 'bozor_iphone_16',
    name: "products.iphone_16",
    image: bozor4,
    price: 18990000,
    discount: "-13%",
    monthlyPrice: "dan 1 384 688 so'm/oyga",
    oldPrice: "22 000 000 so'm",
    newPrice: "18 990 000 so'm",
  },
  {
    id: 'bozor_zeblaze_watch',
    name: "products.zeblaze_watch",
    image: bozor5,
    price: 139999,
    discount: "-61%",
    monthlyPrice: "dan 10 208 so'm/oyga",
    oldPrice: "359 000 so'm",
    newPrice: "139 999 so'm",
  },
  {
    id: 'bozor_hyperx_backpack',
    name: "products.hyperx_backpack",
    image: bozor6,
    price: 529000,
    discount: null,
    monthlyPrice: "dan 38 573 so'm/oyga",
    oldPrice: null,
    newPrice: "529 000 so'm",
  },
];

// Компонент карточки товара
const ProductCard = ({ product }) => {
  const { t } = useTranslation();
  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites(); // <-- Получаем функции избранного
  const favorite = isFavorite(product.id); // <-- Проверяем, в избранном ли товар

  return (
    <div className="rounded-xl flex flex-col justify-between overflow-hidden group bg-white dark:bg-gray-800">
      <div>
        <div className="relative">
          <img src={t(product.image)} alt={t(product.name)} className="w-full h-60 object-cover bg-white dark:bg-gray-700" />
          
          {product.discount && (
            <span className="absolute top-45 left-3 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full cursor-pointer">
              {product.discount}
            </span>
          )}
          {product.promoTag && (
            <span className={`absolute ${product.discount ? 'top-53' : 'top-3'} left-3 bg-blue-500 text-white text-xs font-semibold px-2 py-1 rounded-[50px] cursor-pointer`}>
              {product.promoTag}
            </span>
          )}
          
          <button 
            onClick={() => toggleFavorite(product)} // <-- Обработчик клика
            className="absolute top-3 right-3 bg-white/80 dark:bg-gray-900/70 p-2 rounded-full transition-all duration-300 cursor-pointer"
          >
            {favorite ? (
              <IoHeart className="h-6 w-6 text-red-500" />
            ) : (
              <IoHeartOutline className="h-6 w-6 text-gray-600 dark:text-gray-300" />
            )}
          </button>
        </div>
        
        <div className="p-4">
          <p className="text-gray-800 dark:text-gray-200 text-base mb-3 h-12 overflow-hidden cursor-pointer">{t(product.name)}</p>
          <div className="bg-[#FFF8E1] dark:bg-yellow-900/50 border border-[#FFECB3] dark:border-yellow-800/60 text-sm font-semibold px-3 py-1 rounded-lg inline-block mb-3 cursor-pointer text-yellow-900 dark:text-yellow-200">
            {product.monthlyPrice}
          </div>
          {product.oldPrice && (
            <p className="text-gray-500 dark:text-gray-400 line-through text-sm cursor-pointer">{product.oldPrice}</p>
          )}
          <p className="text-black dark:text-white font-bold text-xl cursor-pointer">{product.newPrice}</p>
        </div>
      </div>

      <div className="p-4 pt-0">
         <button 
            onClick={() => addToCart(product)}
            className="w-full bg-yellow-500 hover:bg-amber-300 text-black font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-colors">
            <IoCartOutline className="mr-2" size={22} />
            {t('bozor.add_to_cart')}
        </button>
      </div>
    </div>
  );
};

// Основной компонент
const Bozor = () => {
  const { t } = useTranslation();

  return (
    <div className="font-sans pl-[50px] py-8">
      <header className="flex items-center mb-6 pr-[50px]">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white cursor-pointer">{t('bozor.title')}</h1>
        <a href="#" className="text-blue-600 dark:text-blue-400 font-semibold text-lg ml-[50px] mt-[5px]">
          {t('bozor.see_all')}
        </a>
      </header>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6 pr-[50px]">
        {productData.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Bozor;