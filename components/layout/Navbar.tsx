'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '@/components/ui/Logo';

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [navColor, setNavColor] = useState('#2A3329');
    const navRef = useRef<HTMLDivElement>(null);
    const pathname = usePathname();

    useEffect(() => {
        // Lazy load GSAP only when needed for scroll effects
        let cleanup: (() => void) | undefined;

        const initScrollEffects = async () => {
            try {
                const [gsapModule, scrollTriggerModule] = await Promise.all([
                    import('gsap'),
                    import('gsap/ScrollTrigger'),
                ]);

                const gsap = gsapModule.default;
                const { ScrollTrigger } = scrollTriggerModule;

                gsap.registerPlugin(ScrollTrigger);

                // Find all sections with dark theme
                const darkSections = gsap.utils.toArray('[data-navbar-theme="dark"]');

                darkSections.forEach((section: any) => {
                    ScrollTrigger.create({
                        trigger: section,
                        start: 'top 5%',
                        end: 'bottom 5%',
                        onEnter: () => setNavColor('#FFFFFF'),
                        onEnterBack: () => setNavColor('#FFFFFF'),
                        onLeave: () => setNavColor('#2A3329'),
                        onLeaveBack: () => setNavColor('#2A3329'),
                    });
                });

                cleanup = () => {
                    ScrollTrigger.getAll().forEach(st => st.kill());
                };
            } catch (error) {
                console.error('Failed to load scroll effects:', error);
            }
        };

        // Delay to not block initial render
        const timeout = setTimeout(initScrollEffects, 200);

        return () => {
            clearTimeout(timeout);
            cleanup?.();
        };
    }, [pathname]);

    useEffect(() => {
        setNavColor('#2A3329');
    }, [pathname]);

    // Simplified logic for maximum reliability
    const isHomePage = pathname === '/';
    const showDarkNav = !isHomePage || isOpen || (navColor !== '#FFFFFF');

    return (
        <nav className="fixed top-0 w-full z-50 pointer-events-none">
            <div
                ref={navRef}
                className={`w-full p-6 md:p-8 flex justify-between items-center relative z-50 pointer-events-auto transition-all duration-500 ${showDarkNav ? 'bg-stone/95 text-[#2A3329] shadow-sm' : 'bg-transparent text-white'
                    }`}
            >
                <Link
                    href="/"
                    className="font-display font-bold text-xl md:text-2xl tracking-tighter hover:text-moss transition-colors flex items-center gap-3"
                >
                    <Logo className="w-8 h-8" />
                    <span>TERRAFORM</span>
                </Link>

                <div className={`hidden md:flex gap-12 text-[10px] uppercase tracking-[0.2em] font-medium transition-colors duration-300 ${showDarkNav ? 'text-dark' : 'text-white'}`}>
                    <Link href="/projects" className="hover:opacity-50 transition-opacity">Projects</Link>
                    <Link href="/services" className="hover:opacity-50 transition-opacity">Services</Link>
                    <Link href="/process" className="hover:opacity-50 transition-opacity">Process</Link>
                    <Link href="/studio" className="hover:opacity-50 transition-opacity">Studio</Link>
                    <Link href="/contact" className="hover:opacity-50 transition-opacity">Contact</Link>
                </div>

                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className={`md:hidden font-display text-xs tracking-widest outline-none ${showDarkNav ? 'text-dark' : 'text-white'}`}
                >
                    {isOpen ? 'CLOSE' : 'MENU'}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 bg-stone flex flex-col justify-center items-center gap-8 text-2xl text-dark font-display transition-all duration-500 ease-expo-out z-40 ${isOpen
                    ? 'translate-y-0 opacity-100 pointer-events-auto'
                    : '-translate-y-full opacity-0 pointer-events-none'
                    }`}
            >
                <Link onClick={() => setIsOpen(false)} href="/projects" className="hover:text-moss transition-colors">Projects</Link>
                <Link onClick={() => setIsOpen(false)} href="/services" className="hover:text-moss transition-colors">Services</Link>
                <Link onClick={() => setIsOpen(false)} href="/process" className="hover:text-moss transition-colors">Process</Link>
                <Link onClick={() => setIsOpen(false)} href="/studio" className="hover:text-moss transition-colors">Studio</Link>
                <Link onClick={() => setIsOpen(false)} href="/contact" className="hover:text-moss transition-colors">Contact</Link>
            </div>
        </nav>
    );
};

export default Navbar;
