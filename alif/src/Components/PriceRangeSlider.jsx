import React, { useCallback, useEffect, useRef } from 'react';

const PriceRangeSlider = ({ min, max, values, onChange }) => {
    const minVal = values.from ? parseFloat(values.from) : min;
    const maxVal = values.to ? parseFloat(values.to) : max;

    const minValRef = useRef(minVal);
    const maxValRef = useRef(maxVal);
    const range = useRef(null);
    const slider = useRef(null);
    const dragging = useRef(null);

    const getPercent = useCallback((value) => Math.round(((value - min) / (max - min)) * 100), [min, max]);
    
    // ИЗМЕНЕНИЕ: Объединил useEffect для большей надежности и изменил стилизацию
    useEffect(() => {
        minValRef.current = minVal;
        maxValRef.current = maxVal;

        const minPercent = getPercent(minVal);
        const maxPercent = getPercent(maxVal);

        if (range.current) {
            range.current.style.left = `${minPercent}%`;
            // Используем 'right' вместо 'width', чтобы линия всегда была между ползунками
            range.current.style.right = `${100 - maxPercent}%`;
        }
    }, [minVal, maxVal, getPercent]);


    const handleMouseMove = useCallback((event) => {
        if (!dragging.current || !slider.current) return;
        
        const rect = slider.current.getBoundingClientRect();
        let clientX = event.clientX;
        if (event.touches) {
            clientX = event.touches[0].clientX;
        }

        const newX = clientX - rect.left;
        const sliderWidth = rect.width;
        const newPercent = Math.max(0, Math.min(100, (newX / sliderWidth) * 100));
        let newValue = Math.round((newPercent / 100) * (max - min) + min);

        if (dragging.current === 'min') {
            newValue = Math.min(newValue, maxValRef.current - 1);
            onChange({ from: newValue, to: maxValRef.current });
        } else {
            newValue = Math.max(newValue, minValRef.current + 1);
            onChange({ from: minValRef.current, to: newValue });
        }
    }, [min, max, onChange]);

    const handleMouseUp = useCallback(() => {
        dragging.current = null;
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
        window.removeEventListener('touchmove', handleMouseMove);
        window.removeEventListener('touchend', handleMouseUp);
    }, [handleMouseMove]);

    const handleMouseDown = (handle) => (event) => {
        event.preventDefault();
        dragging.current = handle;
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
        window.addEventListener('touchmove', handleMouseMove);
        window.addEventListener('touchend', handleMouseUp);
    };

    return (
        <div ref={slider} className="relative w-full h-2 my-4">
            <div className="absolute rounded-full bg-gray-200 dark:bg-slate-700 h-1 w-full top-1/2 -translate-y-1/2"></div>
            <div ref={range} className="absolute rounded-full bg-yellow-400 h-1 top-1/2 -translate-y-1/2"></div>
            <div
                onMouseDown={handleMouseDown('min')}
                onTouchStart={handleMouseDown('min')}
                className="absolute w-5 h-5 bg-white border-2 border-yellow-400 rounded-full shadow-md cursor-pointer top-1/2 -translate-x-1/2 -translate-y-1/2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                style={{ left: `${getPercent(minVal)}%` }}
            ></div>
            <div
                onMouseDown={handleMouseDown('max')}
                onTouchStart={handleMouseDown('max')}
                className="absolute w-5 h-5 bg-white border-2 border-yellow-400 rounded-full shadow-md cursor-pointer top-1/2 -translate-x-1/2 -translate-y-1/2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                style={{ left: `${getPercent(maxVal)}%` }}
            ></div>
        </div>
    );
};

export default PriceRangeSlider;