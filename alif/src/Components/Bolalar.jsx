import React from 'react';
import { IoCartOutline, IoHeart, IoHeartOutline } from 'react-icons/io5'; // Добавил IoHeart
import { useTranslation } from 'react-i18next';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext'; // ИМПОРТ ИЗБРАННОГО

import bolalar1 from '../assets/bolalar1.jpg'
import bolalar2 from '../assets/bolalar2.webp'
import bolalar3 from '../assets/bolalar3.webp'
import bolalar4 from '../assets/bolalar4.jpg'
import bolalar5 from '../assets/bolalar5.jpg'
import bolalar6 from '../assets/bolalar6.jpg'

const initialProducts = [
    { id: 'bolalar_1', name: 'bolalar.p1', image: bolalar1, price: 5999000, discount: '-11%', oldPrice: "6 774 790 so'm", monthlyPrice: "dan 437 427 so'm/oyga", hasVoucher: true },
    { id: 'bolalar_2', name: 'bolalar.p2', image: bolalar2, price: 5799000, discount: null, oldPrice: null, monthlyPrice: "dan 422 844 so'm/oyga", hasVoucher: true },
    { id: 'bolalar_3', name: 'bolalar.p3', image: bolalar3, price: 6199000, discount: null, oldPrice: null, monthlyPrice: "dan 452 010 so'm/oyga", hasVoucher: true },
    { id: 'bolalar_4', name: 'bolalar.p4', image: bolalar4, price: 8399000, discount: '-9%', oldPrice: "9 320 820 so'm", monthlyPrice: "dan 612 427 so'm/oyga", hasVoucher: true },
    { id: 'bolalar_5', name: 'bolalar.p5', image: bolalar5, price: 2199000, discount: '-25%', oldPrice: "2 948 820 so'm", monthlyPrice: "dan 160 344 so'm/oyga", hasVoucher: true },
    { id: 'bolalar_6', name: 'bolalar.p6', image: bolalar6, price: 6999000, discount: null, oldPrice: null, monthlyPrice: "dan 510 344 so'm/oyga", hasVoucher: true },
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

                <div className="absolute bottom-3 left-3 flex flex-col items-start gap-y-2">
                    {product.discount && (
                        <div className="bg-red-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                            {product.discount}
                        </div>
                    )}
                    {product.hasVoucher && (
                        <div className="bg-blue-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                            {t('bolalar.voucher')}
                        </div>
                    )}
                </div>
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
                    {t('bolalar.add_to_cart')}
                </button>
            </div>
        </div>
    );
};

// Основной компонент
const Bolalar = () => {
    const { t } = useTranslation();
    return (
        <div className="font-sans px-4 sm:px-8 lg:px-[50px] py-8">
            <div className='flex items-center mb-6'>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t('bolalar.title')}</h2>
                <a href="#" className="text-blue-600 dark:text-blue-400 font-semibold text-lg ml-6 whitespace-nowrap">
                    {t('bolalar.see_all')}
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

export default Bolalar;