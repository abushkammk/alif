import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { IoCartOutline, IoHeart, IoHeartOutline } from 'react-icons/io5';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';

import Promo from './Promo';
import Footer from './Footer';
import PriceRangeSlider from './PriceRangeSlider';

import phones1 from '../assets/phones1.jpg';
import phones2 from '../assets/phones2.png';
import phones3 from '../assets/phones3.png';
import phones4 from '../assets/phones4.png';
import phones5 from '../assets/phones5.png';
import phones6 from '../assets/phones6.png';
import phones7 from '../assets/phones7.webp';
import phones8 from '../assets/phones8.webp';


import phones9 from '../assets/phones9.png';
import phones10 from '../assets/phones10.png';
import phones11 from '../assets/phones11.webp';
import phones12 from '../assets/phones12.png';


import phones13 from '../assets/phones13.png';
import phones14 from '../assets/phones14.png';
import phones15 from '../assets/phones15.png';
import phones16 from '../assets/phones16.webp';


import phones17 from '../assets/phones17.jpg';
import phones18 from '../assets/phones18.png';
import phones19 from '../assets/phones19.png';
import phones20 from '../assets/phones20.webp';
import phones21 from '../assets/phones21.jpg';
import phones22 from '../assets/phones22.webp';
import phones23 from '../assets/phones23.jpg';
import phones24 from '../assets/phones24.jpg';



// Новые изображения для карточек



const allProducts = [
    { id: 'sg_1', image: phones1, price: 7581000, tag: true, discount: null, brand: 'Novey' },
    { id: 'sg_2', image: phones2, price: 14855000, tag: true, discount: null, brand: 'Xiaomi' },
    { id: 'sg_3', image: phones3, price: 14855000, tag: true, discount: null, brand: 'Xiaomi' },
    { id: 'sg_4', image: phones4, price: 4899000, tag: true, discount: null, brand: 'Oppo' },
    // Обновленные карточки
    { id: 'sg_5', image: phones5, price: 6502000, tag: false, discount: null, brand: 'Samsung' },
    { id: 'sg_6', image: phones6, price: 5502000, tag: false, discount: null, brand: 'Samsung' },
    { id: 'sg_7', image: phones7, price: 14855000, tag: true, discount: null, brand: 'Samsung' },
    { id: 'sg_8', image: phones8, price: 16200000, tag: true, discount: null, brand: 'Samsung' },

       { id: 'sg_9', image: phones9, price: 4899000, tag: true, discount: null, brand: 'Honor' },
    { id: 'sg_10', image: phones10, price: 4540000, tag: true, discount: null, brand: 'Honor' },
    { id: 'sg_11', image: phones11, price: 4666000, tag: true, discount: null, brand: 'Honor' },
    { id: 'sg_12', image: phones12, price: 4211100, tag: true, discount: null, brand: 'Xiaomi' },


    { id: 'sg_13', image: phones13, price: 4498000, tag: true, discount: null, brand: 'Samsung' },
    { id: 'sg_14', image: phones14, price: 5111000, tag: true, discount: null, brand: 'Samsung' },
    { id: 'sg_15', image: phones15, price: 5506000, tag: true, discount: null, brand: 'Samsung' },
    { id: 'sg_16', image: phones16, price: 10888000, oldPrice: "12 735 000 сум", tag: true, discount: "-14%", brand: 'Apple' },

    { id: 'sg_17', image: phones17, price: 3707000, oldPrice: "4 721 250 сум", tag: true, discount: "-21%", brand: 'Honor' },
    { id: 'sg_18', image: phones18, price: 2444000, oldPrice: "3 193 750 сум", tag: true, discount: "-23%", brand: 'Xiaomi' },
    { id: 'sg_19', image: phones19, price: 2444000, oldPrice: "3 193 750 сум", tag: true, discount: "-23%", brand: 'Xiaomi' },
    { id: 'sg_20', image: phones20, price: 17770000, oldPrice: "19 527 500 сум", tag: true, discount: "-9%", brand: 'Samsung' },
    { id: 'sg_21', image: phones21, price: 3707000, oldPrice: "4 721 250 сум", tag: true, discount: "-21%", brand: 'Honor' },
    { id: 'sg_22', image: phones22, price: 4899000, oldPrice: "6 246 250 сум", tag: true, discount: "-21%", brand: 'Honor' },
    { id: 'sg_23', image: phones23, price: 7499000, oldPrice: "9 702 240 сум", tag: true, discount: "-22%", brand: 'Apple' },
    { id: 'sg_24', image: phones24, price: 3111000, oldPrice: "3 800 700 сум", tag: false, discount: "-18%", brand: 'Apple' },
];

const ProductCard = ({ product }) => {
    const { t } = useTranslation();
    const { addToCart } = useCart();
    const { toggleFavorite, isFavorite } = useFavorites();
    const favorite = isFavorite(product.id);

    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl flex flex-col group">
            <div className="relative bg-gray-100 dark:bg-slate-700 p-4 rounded-t-xl">
                <img src={product.image} alt={t(`smartphones_page.products.${product.id}.name`)} className="w-full h-44 object-contain" />
                <button
                    onClick={() => toggleFavorite(product)}
                    className="absolute top-3 right-3 bg-white/80 dark:bg-slate-900/70 p-2 rounded-full transition-all duration-300">
                    {favorite ? (
                        <IoHeart className="h-5 w-5 text-red-500" />
                    ) : (
                        <IoHeartOutline className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                    )}
                </button>
                {product.tag && <div className="absolute top-3 left-3 bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-1 rounded-full">{t('smartphones_page.products.tag')}</div>}
                {product.discount && <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full">{product.discount}</div>}
            </div>
            <div className="p-4 flex flex-col flex-grow">
                <p className="text-gray-800 dark:text-gray-200 text-sm mb-3 h-10 overflow-hidden">{t(`smartphones_page.products.${product.id}.name`)}</p>
                <div className="flex-grow">
                    <div className="bg-amber-100 dark:bg-yellow-900/50 border border-amber-200 dark:border-yellow-800/60 text-yellow-900 dark:text-yellow-200 text-xs font-semibold px-2 py-1 rounded-lg inline-block mb-2">
                        {t(`smartphones_page.products.${product.id}.monthly_price`)}
                    </div>
                    {product.oldPrice && (
                        <p className="text-gray-400 dark:text-gray-500 line-through text-sm mt-1">{product.oldPrice}</p>
                    )}
                                        <p className="text-black dark:text-white font-bold text-lg">{product.price.toLocaleString()} {t('smartphones_page.currency')}</p>
                </div>
                <button
                    onClick={() => addToCart(product)}
                    className="mt-4 w-full bg-[#ffbe1f] hover:bg-yellow-400 text-black font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-colors">
                    <IoCartOutline className="mr-2" size={22} />
                    {t('smartphones_page.product_card.add_to_cart')}
                </button>
            </div>
        </div>
    );
};

const SmartphonesAndGadgets = () => {
    const { t } = useTranslation();
    
    const MIN_PRICE = 39200;
    const MAX_PRICE = 38999000;

    const [displayedProducts, setDisplayedProducts] = useState(allProducts);
    const [priceRange, setPriceRange] = useState({ from: MIN_PRICE, to: MAX_PRICE });
    const [selectedBrands, setSelectedBrands] = useState([]);
    const [sortBy, setSortBy] = useState('all');

    const brands = ["Novey", "Texno max", "Xiaomi", "Corn", "Start", "Oppo", "Samsung"];
    const categories = ["cat_1", "cat_2", "cat_3", "cat_4", "cat_5", "cat_6", "cat_7"];
    
    useEffect(() => {
        let result = [...allProducts];

        const fromPrice = parseFloat(priceRange.from);
        const toPrice = parseFloat(priceRange.to);

        if (!isNaN(fromPrice)) {
            result = result.filter(p => p.price >= fromPrice);
        }
        if (!isNaN(toPrice)) {
            result = result.filter(p => p.price <= toPrice);
        }

        if (selectedBrands.length > 0) {
            result = result.filter(p => selectedBrands.includes(p.brand));
        }

        if (sortBy === 'expensive_first') {
            result.sort((a, b) => b.price - a.price);
        } else if (sortBy === 'cheap_first') {
            result.sort((a, b) => a.price - b.price);
        }

        setDisplayedProducts(result);
    }, [priceRange, selectedBrands, sortBy]);

    const handlePriceInputChange = (e) => {
        let value = parseFloat(e.target.value);
        if(isNaN(value)) value = e.target.name === 'from' ? MIN_PRICE : MAX_PRICE;
        setPriceRange({ ...priceRange, [e.target.name]: value });
    };

    const handleBrandChange = (e) => {
        const { value, checked } = e.target;
        if (checked) {
            setSelectedBrands(prev => [...prev, value]);
        } else {
            setSelectedBrands(prev => prev.filter(brand => brand !== value));
        }
    };

    return (
        <div className="bg-gray-50 dark:bg-slate-900">
            <div className="container mx-auto px-[50px] py-8">
                <div className="mb-6">
                    <nav className="text-sm text-gray-500 dark:text-gray-400">
                        <Link to="/" className="hover:underline">{t('smartphones_page.breadcrumb_catalog')}</Link>
                        <span className="mx-2">/</span>
                        <span className='text-gray-800 dark:text-gray-200'>{t('smartphones_page.breadcrumb_current')}</span>
                    </nav>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{t('smartphones_page.title')}</h1>
                </div>

                <div className="flex gap-x-4 mb-6 text-sm">
                    {categories.map(catKey => (
                        <button key={catKey} className="px-4 py-2 bg-white text-gray-800 dark:bg-slate-800 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-slate-700">
                            {t(`smartphones_page.categories.${catKey}`)}
                        </button>
                    ))}
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar */}
                    <aside className="w-full lg:w-1/4">
                        <div className="bg-white dark:bg-slate-800 p-4 rounded-lg">
                            <h3 className="font-bold mb-4 text-gray-900 dark:text-white">{t('smartphones_page.sidebar.price_title')}</h3>
                            
                            <PriceRangeSlider 
                                min={MIN_PRICE}
                                max={MAX_PRICE}
                                values={priceRange}
                                onChange={setPriceRange}
                            />

                            <div className="flex items-center gap-x-2 mt-4">
                                <div className="relative w-full">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">от</span>
                                    <input name="from" value={Math.round(priceRange.from)} onChange={handlePriceInputChange} type="number" className="pl-8 w-full p-2 border rounded-md bg-gray-100 dark:bg-slate-700 border-gray-200 dark:border-slate-600 text-gray-900 dark:text-gray-200" />
                                </div>
                                <div className="relative w-full">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">до</span>
                                    <input name="to" value={Math.round(priceRange.to)} onChange={handlePriceInputChange} type="number" className="pl-8 w-full p-2 border rounded-md bg-gray-100 dark:bg-slate-700 border-gray-200 dark:border-slate-600 text-gray-900 dark:text-gray-200" />
                                </div>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-slate-800 p-4 rounded-lg mt-6">
                            <h3 className="font-bold mb-2 text-gray-900 dark:text-white">{t('smartphones_page.sidebar.brand_title')}</h3>
                            {brands.map(brand => (
                                <div key={brand} className="flex items-center mb-2">
                                    <input value={brand} onChange={handleBrandChange} type="checkbox" id={brand} className="h-4 w-4 rounded border-gray-300 dark:border-slate-600 bg-gray-100 dark:bg-slate-700 text-blue-600 focus:ring-blue-500" />
                                    <label htmlFor={brand} className="ml-2 text-gray-700 dark:text-gray-300">{brand}</label>
                                </div>
                            ))}
                            <button className="text-blue-600 dark:text-blue-400 mt-2 font-semibold">{t('smartphones_page.sidebar.show_more', {count: 34})}</button>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="w-full lg:w-3/4">
                        <div className="flex items-center mb-4 text-sm">
                            <span className="mr-4 text-gray-600 dark:text-gray-400">{t('smartphones_page.sorting.label')}</span>
                            <div className="flex gap-x-2 font-semibold">
                                <button onClick={() => setSortBy('all')} className={`px-4 py-2 rounded-lg ${sortBy === 'all' ? 'bg-[#ffbe1f] text-black' : 'text-blue-600 hover:bg-gray-200 dark:hover:bg-slate-800'}`}>{t('smartphones_page.sorting.all')}</button>
                                <button onClick={() => setSortBy('expensive_first')} className={`px-4 py-2 rounded-lg ${sortBy === 'expensive_first' ? 'bg-[#ffbe1f] text-black' : 'text-blue-600 hover:bg-gray-200 dark:hover:bg-slate-800'}`}>{t('smartphones_page.sorting.expensive_first')}</button>
                                <button onClick={() => setSortBy('cheap_first')} className={`px-4 py-2 rounded-lg ${sortBy === 'cheap_first' ? 'bg-[#ffbe1f] text-black' : 'text-blue-600 hover:bg-gray-200 dark:hover:bg-slate-800'}`}>{t('smartphones_page.sorting.cheap_first')}</button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {displayedProducts.length > 0 ? (
                                displayedProducts.map(p => <ProductCard key={p.id} product={p} />)
                            ) : (
                                <p className="col-span-full text-center text-gray-500 dark:text-gray-400 mt-8">Товары не найдены.</p>
                            )}
                        </div>

                        {/* Pagination */}
                        <div className="flex justify-center items-center mt-8">
                            <div className="flex items-stretch border border-gray-200 rounded-lg overflow-hidden bg-white dark:bg-slate-800 dark:border-slate-700 text-sm shadow-sm">
                                <button className="px-6 py-4 text-gray-400 dark:text-gray-500 border-r border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors">
                                    &lt;
                                </button>
                                <button className="px-6 py-4 font-semibold text-black bg-amber-200 dark:bg-amber-600 dark:text-white border-r border-gray-200 dark:border-slate-700">
                                    1
                                </button>
                                <button className="px-6 py-4 text-gray-700 dark:text-gray-300 border-r border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors">
                                    2
                                </button>
                                <button className="px-6 py-4 text-gray-700 dark:text-gray-300 border-r border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors">
                                    3
                                </button>
                                <button className="px-6 py-4 text-gray-700 dark:text-gray-300 border-r border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors">
                                    4
                                </button>
                                <button className="px-6 py-4 text-gray-700 dark:text-gray-300 border-r border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors">
                                    5
                                </button>
                                <span className="px-6 py-4 text-gray-700 dark:text-gray-300 border-r border-gray-200 dark:border-slate-700 flex items-center">
                                    ...
                                </span>
                                <button className="px-6 py-4 text-gray-700 dark:text-gray-300 border-r border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors">
                                    176
                                </button>
                               
                            </div>
                        </div>
                    </main>
                </div>
            </div>
            <Promo />
        </div>
    )
}

export default SmartphonesAndGadgets;