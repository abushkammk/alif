import React from 'react';
import { useCart } from '../context/CartContext';
import { useTranslation } from 'react-i18next';
import { IoTrashOutline } from 'react-icons/io5';
import { Link } from 'react-router-dom';

const Cart = () => {
    const { t } = useTranslation();
    const { cartItems, updateQuantity, removeFromCart, clearCart } = useCart();

    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    if (cartItems.length === 0) {
        return (
            <div className="bg-white dark:bg-slate-900 min-h-screen flex flex-col items-center justify-center text-center px-4">
                <h1 className="text-3xl font-bold mb-4 text-gray-800 dark:text-white">Корзина пуста</h1>
                <p className="text-gray-500 dark:text-gray-400 mb-6">Но это никогда не поздно исправить :)</p>
                <Link to="/" className="bg-[#ffbe1f] hover:bg-yellow-400 text-black font-bold py-3 px-8 rounded-lg transition-colors">
                    В каталог товаров
                </Link>
            </div>
        )
    }

    return (
        <div className="bg-white dark:bg-slate-900 min-h-screen px-4 sm:px-8 lg:px-[50px] py-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold mb-4 text-gray-800 dark:text-white">
                    {t('cart.title')} <span className="text-gray-400 font-normal text-2xl">{totalItems} {t('cart.item_count')}</span>
                </h1>
                
                <div className="flex justify-between items-center mb-6 border-b pb-4 dark:border-gray-700">
                    <div className="flex gap-x-6 text-sm">
                        <button onClick={clearCart} className="text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-500">Удалить всё</button>
                    </div>
                    <div className="flex items-center">
                        <label htmlFor="selectAll" className="mr-2 text-sm text-gray-600 dark:text-gray-300">Выбрать всё</label>
                        <input type="checkbox" id="selectAll" className="form-checkbox h-5 w-5 text-yellow-500 border-gray-300 rounded focus:ring-yellow-400"/>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Items Column */}
                    <div className="lg:col-span-2 space-y-4">
                        {cartItems.map(item => (
                            <div key={item.id} className="bg-gray-50 dark:bg-slate-800 rounded-lg p-4 flex items-start gap-x-4 relative">
                                <input type="checkbox" defaultChecked className="form-checkbox h-5 w-5 text-yellow-500 border-gray-300 rounded focus:ring-yellow-400 mt-1"/>
                                <img src={item.image} alt={t(item.name)} className="w-24 h-24 object-contain bg-white rounded-md"/>
                                <div className="flex-grow">
                                    <p className="font-semibold text-gray-800 dark:text-white">{t(item.name)}</p>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Цена: <span className="font-semibold text-base text-gray-800 dark:text-white">{item.price.toLocaleString()} сум</span></p>
                                    
                                    <div className="flex items-center gap-x-2 mt-4">
                                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="bg-gray-200 dark:bg-slate-600 px-3 py-1 rounded-md">-</button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="bg-gray-200 dark:bg-slate-600 px-3 py-1 rounded-md">+</button>
                                    </div>
                                </div>
                                <button onClick={() => removeFromCart(item.id)} className="absolute bottom-4 right-4 text-gray-500 hover:text-red-500 flex items-center gap-x-1">
                                    <IoTrashOutline/>
                                    <span className="text-sm">Удалить</span>
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Summary Column */}
                    <div className="lg:col-span-1">
                        <div className="bg-gray-100 dark:bg-slate-800 p-6 rounded-lg sticky top-28">
                            <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">{t('cart.summary_title')}</h3>
                            <div className="flex justify-between mb-2">
                                <span className="text-gray-600 dark:text-gray-300">Кол-во товаров</span>
                                <span>{totalItems} шт.</span>
                            </div>
                            <div className="flex justify-between mb-4">
                                <span className="text-gray-600 dark:text-gray-300">Доставка</span>
                                <span className="text-green-500 font-semibold">Бесплатно</span>
                            </div>
                            <div className="flex justify-between font-bold text-xl mb-6">
                                <span className="text-gray-800 dark:text-white">Итого</span>
                                <span className="text-gray-800 dark:text-white">{totalPrice.toLocaleString()} сум</span>
                            </div>
                            <button className="w-full bg-[#ffbe1f] hover:bg-yellow-400 text-black font-bold py-3 rounded-lg transition-colors">
                                {t('cart.checkout_button')}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;