'use client';

import { useEffect, useState, useRef } from 'react';

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
    const [isReady, setIsReady] = useState(false);
    const lenisRef = useRef<any>(null);

    useEffect(() => {
        // Delay initialization to not block main thread
        const initTimeout = setTimeout(async () => {
            try {
                // Dynamic imports - only load when needed
                const [{ default: Lenis }, gsapModule, scrollTriggerModule] = await Promise.all([
                    import('lenis'),
                    import('gsap'),
                    import('gsap/ScrollTrigger'),
                ]);

                const gsap = gsapModule.default;
                const { ScrollTrigger } = scrollTriggerModule;

                gsap.registerPlugin(ScrollTrigger);

                // Check if mobile device
                const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

                // Initialize Lenis with optimized settings
                const lenis = new Lenis({
                    lerp: isMobile ? 0.12 : 0.1,
                    duration: 1.2,
                    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                    orientation: 'vertical',
                    gestureOrientation: 'vertical',
                    smoothWheel: true,
                    wheelMultiplier: 0.8,
                    touchMultiplier: isMobile ? 1.5 : 2,
                    syncTouch: true,
                    syncTouchLerp: 0.075,
                });

                lenisRef.current = lenis;

                // Optimized ScrollTrigger sync
                lenis.on('scroll', ScrollTrigger.update);

                // Use RAF for smooth animation
                gsap.ticker.add((time: number) => {
                    lenis.raf(time * 1000);
                });

                gsap.ticker.lagSmoothing(0);

                ScrollTrigger.config({
                    limitCallbacks: true,
                    ignoreMobileResize: true,
                });

                // Refresh after fonts load
                if (typeof document !== 'undefined' && 'fonts' in document) {
                    (document as any).fonts.ready.then(() => {
                        ScrollTrigger.refresh();
                    });
                }

                setIsReady(true);
            } catch (error) {
                console.error('Failed to initialize smooth scroll:', error);
                setIsReady(true); // Still render children even if Lenis fails
            }
        }, 100); // Small delay to let critical content render first

        return () => {
            clearTimeout(initTimeout);
            if (lenisRef.current) {
                lenisRef.current.destroy();
            }
        };
    }, []);

    return <>{children}</>;
}
