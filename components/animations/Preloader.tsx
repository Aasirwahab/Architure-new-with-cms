'use client';

import React, { useEffect, useRef, useState } from 'react';

const Preloader: React.FC = () => {
    const loaderRef = useRef<HTMLDivElement>(null);
    const barRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        // Use CSS animations instead of GSAP for preloader
        // This avoids loading the heavy GSAP library just for preloader

        const bar = barRef.current;
        const loader = loaderRef.current;

        if (!bar || !loader) return;

        // Animate progress bar with CSS
        bar.style.transition = 'width 1s ease-out';
        bar.style.width = '100%';

        // After progress completes, slide up and hide
        const hideTimeout = setTimeout(() => {
            loader.style.transition = 'transform 0.6s cubic-bezier(0.76, 0, 0.24, 1)';
            loader.style.transform = 'translateY(-100%)';

            // Dispatch event and remove from DOM
            setTimeout(() => {
                setIsVisible(false);
                window.dispatchEvent(new CustomEvent('loaderFinished'));
            }, 600);
        }, 1200);

        return () => {
            clearTimeout(hideTimeout);
        };
    }, []);

    if (!isVisible) return null;

    return (
        <div
            ref={loaderRef}
            className="fixed inset-0 z-[10000] bg-[#CBBBA0] flex flex-col justify-center items-center overflow-hidden preloader-container"
        >
            <div className="font-display text-white text-4xl md:text-6xl font-bold tracking-tighter mb-4 animate-pulse">
                TERRAFORM
            </div>
            <div className="w-48 h-1 bg-white/10 relative overflow-hidden">
                <div
                    ref={barRef}
                    className="absolute inset-0 bg-white preloader-bar"
                />
            </div>
        </div>
    );
};

export default Preloader;
