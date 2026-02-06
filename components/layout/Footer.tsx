'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Footer: React.FC = () => {
    const footerRef = useRef<HTMLDivElement>(null);
    const hasAnimated = useRef(false);

    useEffect(() => {
        if (hasAnimated.current) return;

        const initAnimation = async () => {
            try {
                const [gsapModule, scrollTriggerModule] = await Promise.all([
                    import('gsap'),
                    import('gsap/ScrollTrigger'),
                ]);

                const gsap = gsapModule.default;
                const { ScrollTrigger } = scrollTriggerModule;

                gsap.registerPlugin(ScrollTrigger);

                gsap.from('.footer-fade', {
                    y: 50,
                    opacity: 0,
                    duration: 1.2,
                    ease: 'power3.out',
                    stagger: 0.1,
                    scrollTrigger: {
                        trigger: '.footer-fade',
                        start: 'top 95%',
                    }
                });

                hasAnimated.current = true;
            } catch (error) {
                console.error('Failed to load footer animations:', error);
            }
        };

        // Delay animation init
        const timeout = setTimeout(initAnimation, 300);
        return () => clearTimeout(timeout);
    }, []);

    return (
        <>
            {/* Spacer for scroll room */}
            <div className="h-screen pointer-events-none" />

            <footer
                ref={footerRef}
                id="footer"
                className="footer-sticky fixed bottom-0 left-0 w-full h-screen z-0 bg-dark text-stone flex flex-col justify-center items-center overflow-hidden"
                data-navbar-theme="dark"
            >
                {/* Background Image - Using Next.js Image for optimization */}
                <Image
                    src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/1c6b6980-54e4-4d8c-9ff6-e09b844d7b01_3840w.webp"
                    alt="Footer background"
                    fill
                    className="footer-bg object-cover opacity-40 pointer-events-none"
                    sizes="100vw"
                    priority={false}
                    loading="lazy"
                    quality={75}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-dark/60" />

                {/* Content */}
                <div className="footer-content relative z-10 text-center px-6 w-full max-w-7xl mx-auto flex flex-col items-center">
                    <div className="footer-kicker text-xs uppercase tracking-[0.3em] mb-4 text-stone/50 font-bold font-display footer-fade">
                        Have a project?
                    </div>

                    <a
                        href="mailto:hello@terraform.com"
                        className="footer-cta font-display text-[8vw] leading-none hover:text-white transition-colors block font-semibold mb-8 footer-fade"
                    >
                        LET&apos;S TALK
                    </a>

                    <div className="footer-links flex justify-center gap-8 mt-12 text-sm uppercase tracking-widest text-stone font-bold footer-fade z-10">
                        <a href="#" className="hover:text-white transition-colors">Instagram</a>
                        <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
                        <a href="#" className="hover:text-white transition-colors">Behance</a>
                    </div>

                    <div className="footer-copy mt-20 text-[10px] text-stone/30 tracking-widest font-bold footer-fade">
                        © 2026 Webvoxelstudio. All Rights Reserved | Developed by Wahab Aasir
                    </div>
                </div>
            </footer>
        </>
    );
};

export default Footer;
