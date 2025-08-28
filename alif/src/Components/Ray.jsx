import React from 'react';
import { IoCartOutline, IoHeart, IoHeartOutline } from 'react-icons/io5'; // Добавил IoHeart
import { useTranslation } from 'react-i18next';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext'; // ИМПОРТ ИЗБРАННОГО

import ray1 from '../assets/ray1.jpeg'
import ray2 from '../assets/ray2.jpg'
import ray3 from '../assets/ray3.jpg'
import ray4 from '../assets/ray4.jpg'
import ray5 from '../assets/ray5.jpg'
import ray6 from '../assets/ray6.jpg'

const initialProducts = [
    { id: 'ray_1', name: 'ray.p1', image: ray1, price: 7999000, discount: null, oldPrice: null, monthlyPrice: "dan 583 260 so'm/oyga" },
    { id: 'ray_2', name: 'ray.p2', image: ray2, price: 7999000, discount: null, oldPrice: null, monthlyPrice: "dan 583 260 so'm/oyga" },
    { id: 'ray_3', name: 'ray.p3', image: ray3, price: 4999000, discount: '-28%', oldPrice: "6 999 000 so'm", monthlyPrice: "dan 364 510 so'm/oyga" },
    { id: 'ray_4', name: 'ray.p4', image: ray4, price: 7999000, discount: null, oldPrice: null, monthlyPrice: "dan 583 260 so'm/oyga" },
    { id: 'ray_5', name: 'ray.p5', image: ray5, price: 7999000, discount: null, oldPrice: null, monthlyPrice: "dan 583 260 so'm/oyga" },
    { id: 'ray_6', name: 'ray.p6', image: ray6, price: 5999000, discount: null, oldPrice: null, monthlyPrice: "dan 437 427 so'm/oyga" },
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
                            +Vaucher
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
                    {t('ray.add_to_cart')}
                </button>
            </div>
        </div>
    );
};

// Основной компонент
const Ray = () => {
    const { t } = useTranslation();
    return (
        <div className="font-sans px-4 sm:px-8 lg:px-[50px] py-8">
            <div className='flex items-center mb-6'>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t('ray.title')}</h2>
                <a href="#" className="text-blue-600 dark:text-blue-400 font-semibold text-lg ml-6 whitespace-nowrap">
                    {t('ray.see_all')}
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

export default Ray;