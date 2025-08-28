import React from 'react';
import { useFavorites } from '../context/FavoritesContext';
import { useCart } from '../context/CartContext';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { IoCartOutline, IoHeart } from 'react-icons/io5'; // IoHeart для заполненного сердца

const Favorites = () => {
    const { t } = useTranslation();
    const { favorites, toggleFavorite } = useFavorites();
    const { addToCart } = useCart();

    if (favorites.length === 0) {
        return (
            <div className="bg-white dark:bg-slate-900 min-h-screen flex flex-col items-center justify-center text-center px-4">
                <h1 className="text-3xl font-bold mb-4 text-gray-800 dark:text-white">В избранном пусто</h1>
                <p className="text-gray-500 dark:text-gray-400 mb-6">Добавляйте товары, нажимая на сердечко</p>
                <Link to="/" className="bg-[#ffbe1f] hover:bg-yellow-400 text-black font-bold py-3 px-8 rounded-lg transition-colors">
                    В каталог товаров
                </Link>
            </div>
        )
    }

    return (
        <div className="bg-white dark:bg-slate-900 min-h-screen px-4 sm:px-8 lg:px-[50px] py-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-white">
                    {t('nav.favorites')}
                </h1>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                    {favorites.map(product => (
                        <div key={product.id} className="bg-white dark:bg-slate-800 rounded-xl flex flex-col group p-4 border dark:border-slate-700">
                            <div className="relative">
                                <img src={product.image} alt={t(product.name)} className="w-full h-44 object-contain rounded-md" />
                                <button onClick={() => toggleFavorite(product)} className="absolute top-2 right-2 text-red-500">
                                    <IoHeart size={24} />
                                </button>
                                {product.discount && <span className="absolute bottom-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">{product.discount}</span>}
                                <span className="absolute bottom-2 left-14 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded-full">суперцена</span>
                            </div>
                            <div className="flex-grow mt-4">
                                <p className="text-sm text-gray-800 dark:text-gray-200 mb-2 h-10">{t(product.name)}</p>
                                <div className="bg-yellow-100 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-200 text-xs font-semibold px-2 py-1 rounded-lg inline-block">
                                    {product.monthlyPrice}
                                </div>
                                <p className="text-gray-400 dark:text-gray-500 line-through text-sm mt-1">{product.oldPrice}</p>
                                <p className="text-black dark:text-white font-bold text-lg">{product.newPrice}</p>
                            </div>
                            <button onClick={() => addToCart(product)} className="mt-4 w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-2 px-4 rounded-lg flex items-center justify-center transition-colors">
                                <IoCartOutline className="mr-2" size={20} />
                                В корзину
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Favorites;