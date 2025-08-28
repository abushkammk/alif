import React from 'react';
import { IoCartOutline, IoHeart, IoHeartOutline } from 'react-icons/io5'; // Добавил IoHeart
import { useTranslation } from 'react-i18next';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext'; // ИМПОРТ ИЗБРАННОГО

import byd1 from '../assets/byd1.jpg';
import byd2 from '../assets/byd2.png';
import byd3 from '../assets/byd3.png';
import byd4 from '../assets/byd4.webp';
import byd5 from '../assets/byd5.jpg';
import byd6 from '../assets/byd6.jpg';

const initialProducts = [
    { id: 'byd_1', name: 'byd.p1', image: byd1, price: 239100000, discount: null, oldPrice: null, monthlyPrice: "dan 6 973 750 so'm/oyga" },
    { id: 'byd_2', name: 'byd.p2', image: byd2, price: 389700000, discount: null, oldPrice: null, monthlyPrice: "dan 11 708 750 so'm/oyga" },
    { id: 'byd_3', name: 'byd.p3', image: byd3, price: 324300000, discount: null, oldPrice: null, monthlyPrice: "dan 9 458 750 so'm/oyga" },
    { id: 'byd_4', name: 'byd.p4', image: byd4, price: 432300000, discount: null, oldPrice: null, monthlyPrice: "dan 12 608 750 so'm/oyga" },
    { id: 'byd_5', name: 'byd.p5', image: byd5, price: 389700000, discount: null, oldPrice: null, monthlyPrice: "dan 11 413 750 so'm/oyga" },
    { id: 'byd_6', name: 'byd.p6', image: byd6, price: 276400000, discount: null, oldPrice: null, monthlyPrice: "dan 8 310 428 so'm/oyga" },
];

const ProductCard = ({ product }) => {
    const { t } = useTranslation();
    const { addToCart } = useCart();
    const { toggleFavorite, isFavorite } = useFavorites(); // <-- Получаем функции избранного
    const favorite = isFavorite(product.id); // <-- Проверяем, в избранном ли товар
    
    const numericPrice = typeof product.price === 'string' ? parseFloat(product.price.replace(/ so'm/g, '').replace(/\s/g, '')) : product.price;
    const nameKey = product.nameKey || product.name;

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl flex flex-col group">
            <div className="relative bg-gray-50 dark:bg-gray-700 p-4 rounded-t-xl">
                <img src={product.image} alt={t(nameKey)} className="w-full h-44 object-contain" />
                <button 
                    onClick={() => toggleFavorite(product)} // <-- Обработчик клика
                    className="absolute top-3 right-3 bg-white/80 dark:bg-gray-900/70 p-2 rounded-full transition-all duration-300">
                    {favorite ? (
                        <IoHeart className="h-5 w-5 text-red-500" />
                    ) : (
                        <IoHeartOutline className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                    )}
                </button>
                <div className="absolute bottom-3 left-3 flex flex-col items-start gap-y-2">
                    {product.discount && (
                        <div className="bg-red-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                            {product.discount}
                        </div>
                    )}
                    {product.hasVoucher && (
                        <div className="bg-blue-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                            +Vaucher
                        </div>
                    )}
                </div>
            </div>
            <div className="p-4 flex flex-col flex-grow">
                <p className="text-gray-800 dark:text-gray-200 text-sm mb-3 h-10 overflow-hidden">{t(nameKey)}</p>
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
                    onClick={() => addToCart({ ...product, price: numericPrice, name: nameKey })}
                    className="mt-2 w-full bg-yellow-500 hover:bg-amber-300 text-black font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-colors">
                    <IoCartOutline className="mr-2" size={22} />
                    {t('byd.add_to_cart')}
                </button>
            </div>
        </div>
    );
};

const BYD = () => {
    const { t } = useTranslation();
    return (
        <div className="font-sans px-4 sm:px-8 lg:px-[50px] py-8">
            <div className='flex items-center mb-6'>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t('byd.title')}</h2>
                <a href="#" className="text-blue-600 dark:text-blue-400 font-semibold text-lg ml-6 whitespace-nowrap">
                    {t('byd.see_all')} &gt;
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

export default BYD;