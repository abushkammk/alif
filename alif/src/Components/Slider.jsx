import React, { useState, useEffect, useCallback } from 'react';
import { IoChevronBack, IoChevronForward } from 'react-icons/io5';

import slider1 from '../assets/slider1.png'
import slider2 from '../assets/slider2.png'
import slider3 from '../assets/slider3.png'
import slider4 from '../assets/slider4.png'
import slider5 from '../assets/slider5.png'
import slider6 from '../assets/slider6.png'
const slides = [
  { id: 1, url: slider1, alt: "Изображение утюга и миксера" },
  { id: 2, url: slider2, alt: "Изображение карнаев" },
  { id: 3, url: slider3, alt: "Изображение 3" },
  { id: 4, url: slider4, alt: "Изображение 4" },
  { id: 5, url: slider5, alt: "Изображение 5" },
  { id: 6, url: slider6, alt: "Изображение 6" },
];

const Slider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = useCallback(() => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? slides.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  }, [currentIndex]);

  const nextSlide = useCallback(() => {
    const isLastSlide = currentIndex === slides.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  }, [currentIndex]);

  const goToSlide = (slideIndex) => {
    setCurrentIndex(slideIndex);
  };

  useEffect(() => {
    const timer = setTimeout(nextSlide, 5000);
    return () => clearTimeout(timer);
  }, [currentIndex, nextSlide]);


  return (
    <main className="w-full px-[50px] py-4 ">
        <div className="w-full h-[350px] m-auto relative group rounded-2xl overflow-hidden">
            
            <div 
              className="w-full h-full bg-center bg-cover duration-500  rounded-2xl"
            >
                 <div 
                    className='w-full h-full flex transition-transform ease-out duration-500' 
                    style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                    {slides.map((slide) => (
                        <img 
                            key={slide.id}
                            src={slide.url} 
                            alt={slide.alt}
                            className='w-full h-full object-cover flex-shrink-0'
                        />
                    ))}
                </div>
            </div>

          

            <div className=' absolute top-1/2 -translate-y-1/2 left-5 text-2xl rounded-full p-2 bg-black/20 text-white cursor-pointer'>
                <IoChevronBack onClick={prevSlide} size={30} />
            </div>
            <div className=' absolute top-1/2 -translate-y-1/2 right-5 text-2xl rounded-full p-2 bg-black/20 text-white cursor-pointer'>
                <IoChevronForward onClick={nextSlide} size={30} />
            </div>

            <div className='absolute bottom-5 left-1/2 -translate-x-1/2 flex justify-center items-center gap-x-2'>
                {slides.map((slide, slideIndex) => (
                    <div
                        key={slide.id}
                        onClick={() => goToSlide(slideIndex)}
                        className={`cursor-pointer transition-all duration-300 rounded-full ${currentIndex === slideIndex ? 'bg-yellow-400 w-3 h-3' : 'bg-white/70 w-2.5 h-2.5'}`}
                    ></div>
                ))}
            </div>
        </div>
    </main>
  );
};

export default Slider;