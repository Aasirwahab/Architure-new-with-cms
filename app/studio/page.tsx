'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
import Link from 'next/link';
import { useGSAP } from '@gsap/react';

// Separate component to isolate GSAP logic from page props to prevent Next.js 15 enumeration errors
function StudioContent() {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Initial states for scroll-triggered animations
        gsap.set('.aperture-reveal', { clipPath: 'inset(0% 50% 0% 50%)' });

        // Listen for preloader finished event to set sessionStorage
        const handleLoaderFinished = () => {
            sessionStorage.setItem('preloaderFinished', 'true');
        };

        window.addEventListener('loaderFinished', handleLoaderFinished);

        // ScrollTrigger animations
        const stTimeout = setTimeout(() => {
            // Aperture Image Reveal
            const apertures = gsap.utils.toArray('.aperture-reveal');
            apertures.forEach((ap: any) => {
                gsap.to(ap,
                    {
                        clipPath: 'inset(0% 0% 0% 0%)',
                        duration: 2,
                        ease: 'expo.inOut',
                        scrollTrigger: {
                            trigger: ap,
                            start: 'top 80%',
                        }
                    }
                );
            });

            // Horizontal Laboratory Scroll (Desktop only)
            const mm = gsap.matchMedia();

            mm.add("(min-width: 768px)", () => {
                const items = gsap.utils.toArray('.lab-item-v3');
                items.forEach((item: any) => {
                    gsap.from(item, {
                        y: 100,
                        opacity: 0,
                        duration: 1.2,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: item,
                            start: "top 85%",
                            toggleActions: "play none none reverse"
                        }
                    });

                    // Subtle image parallax
                    const img = item.querySelector('img');
                    if (img) {
                        gsap.fromTo(img,
                            { y: -30, scale: 1.1 },
                            {
                                y: 30,
                                scale: 1,
                                ease: "none",
                                scrollTrigger: {
                                    trigger: item,
                                    start: "top bottom",
                                    end: "bottom top",
                                    scrub: true
                                }
                            }
                        );
                    }
                });
            });

            mm.add("(max-width: 767px)", () => {
                // Mobile: Fade-in reveal for each card
                const labCards = gsap.utils.toArray('.lab-card-mobile');
                labCards.forEach((card: any, i: number) => {
                    gsap.from(card, {
                        y: 60,
                        opacity: 0,
                        duration: 1,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 85%',
                        }
                    });
                });
            });

            // Parallax Text
            gsap.to('.parallax-text', {
                x: -200,
                scrollTrigger: {
                    trigger: '.parallax-text-trigger',
                    scrub: 1,
                    start: 'top bottom',
                    end: 'bottom top'
                }
            });

            ScrollTrigger.refresh();
        }, 100);

        return () => {
            window.removeEventListener('loaderFinished', handleLoaderFinished);
            clearTimeout(stTimeout);
        };
    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="bg-stone min-h-screen text-dark font-body overflow-x-hidden">

            {/* 1. THE MONOLITH HERO */}
            <section className="h-screen flex flex-col justify-center relative px-6 md:px-20 border-b border-dark/5 bg-stone">
                <div className="max-w-[1400px] mx-auto w-full">
                    <span className="font-display text-[10px] uppercase tracking-[0.6em] mb-12 block text-moss font-bold animate-fade-in">
                        Volume 01: The Studio
                    </span>
                    <h1 className="studio-hero-title font-display text-[14vw] md:text-[16vw] font-bold leading-[0.75] uppercase tracking-tighter animate-slide-up">
                        STUDIO
                    </h1>
                    <div className="grid md:grid-cols-12 mt-12 gap-12">
                        <div className="md:col-start-7 md:col-span-5 animate-fade-in-delay">
                            <p className="text-xl md:text-3xl font-light text-sage leading-tight">
                                An architectural laboratory dedicated to the <span className="text-dark font-normal italic">reduction of noise</span> and the amplification of structural truth.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Technical Coordinate Overlay */}
                <div className="absolute bottom-10 right-10 text-[8px] font-mono opacity-20 hidden md:block leading-relaxed">
                    LAT: 35.6762° N <br /> LNG: 139.6503° E <br /> ELEV: 42M
                </div>
            </section>

            {/* 2. THE MANIFESTO OF WEIGHT */}
            <section className="py-40 px-6 md:px-20 max-w-[1400px] mx-auto bg-oat">
                <div className="grid md:grid-cols-12 gap-12 md:gap-24 items-start">
                    <div className="md:col-span-6 studio-reveal">
                        <div className="aperture-reveal aspect-[4/5] bg-dark mb-12 overflow-hidden relative">
                            <img
                                src="https://images.unsplash.com/photo-1754660000137-e083fc364565?auto=format&fit=crop&q=80&w=1600"
                                className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-[3s]"
                                alt="Brutalist Detail"
                            />
                        </div>
                        <h2 className="font-display text-4xl md:text-6xl font-bold uppercase leading-none mb-8">
                            THE POETRY <br /> OF MASS.
                        </h2>
                        <p className="text-xl text-sage font-light leading-relaxed">
                            We believe in the weight of things. In a digital world of flickering screens, we find solace in the permanence of concrete and the honesty of a steel junction. Our studio is a workshop where we test the limits of gravity.
                        </p>
                    </div>
                    <div className="md:col-span-6 pt-32 md:pt-60 space-y-24">
                        <div className="border-l border-moss pl-12">
                            <h3 className="font-display text-xs uppercase tracking-widest font-bold opacity-30 mb-6">01. Site Spirit</h3>
                            <p className="text-lg text-sage font-light">Architecture should not be an imposition. It is a dialogue between the earth and the sky. We spend months on-site before the first line is drawn.</p>
                        </div>
                        <div className="border-l border-moss pl-12">
                            <h3 className="font-display text-xs uppercase tracking-widest font-bold opacity-30 mb-6">02. Material Integrity</h3>
                            <p className="text-lg text-sage font-light">Stone, wood, glass. We treat materials as living entities. We allow them to weather, to age, and to tell the story of time.</p>
                        </div>
                        <div className="border-l border-moss pl-12">
                            <h3 className="font-display text-xs uppercase tracking-widest font-bold opacity-30 mb-6">03. Human Scale</h3>
                            <p className="text-lg text-sage font-light">Monumentality must serve the intimate. We design for the hand as much as we design for the horizon.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. PARALLAX STRIP */}
            <section className="parallax-text-trigger py-20 border-y border-black/5 overflow-hidden">
                <div className="parallax-text font-display text-[15vw] font-bold whitespace-nowrap opacity-[0.03] leading-none uppercase select-none pointer-events-none">
                    RESEARCH • DESIGN • ENGINEERING • REALIZATION • RESEARCH • DESIGN • ENGINEERING
                </div>
            </section>

            {/* 4. THE LABORATORY - Responsive Layout */}
            {/* Desktop: Horizontal Scroll | Mobile: Vertical Cards */}

            {/* Mobile Layout */}
            <section className="md:hidden bg-mist py-20 px-6">
                <div className="mb-12">
                    <span className="font-display text-[10px] uppercase tracking-[0.5em] mb-4 block text-moss font-bold">The Laboratory</span>
                    <h2 className="font-display text-5xl font-bold uppercase leading-[0.85] mb-6">TECH <br /> STACK.</h2>
                    <p className="text-sage font-light">Inside our R&D facility where we merge ancient craft with future technology.</p>
                </div>

                <div className="space-y-8">
                    {[
                        { title: 'Robotic Milling', desc: 'Precision carving of complex basalt and stone forms using custom 7-axis robotic arms.', img: 'https://images.unsplash.com/photo-1761948467556-b308a6b01f3b?auto=format&fit=crop&q=80&w=800' },
                        { title: 'LiDAR Mapping', desc: 'Surgical site analysis through 3D laser scanning to integrate structures into existing topographies.', img: 'https://images.unsplash.com/photo-1758727667351-bf372faa35b2?auto=format&fit=crop&q=80&w=800' },
                        { title: 'Parametric BIM', desc: 'Real-time structural simulation that ensures zero-waste construction protocols.', img: 'https://images.unsplash.com/photo-1763420250988-9085a8bc5053?auto=format&fit=crop&q=80&w=800' }
                    ].map((item, idx) => (
                        <div key={idx} className="lab-card-mobile bg-white/50 border border-dark/5 overflow-hidden shadow-lg">
                            <div className="aspect-video overflow-hidden relative">
                                <img src={item.img} className="w-full h-full object-cover" alt={item.title} />
                            </div>
                            <div className="p-6">
                                <span className="font-display text-4xl font-bold opacity-10 mb-2 block">0{idx + 1}</span>
                                <h3 className="font-display text-2xl font-bold uppercase mb-4">{item.title}</h3>
                                <p className="text-sage font-light leading-relaxed text-sm">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Desktop Layout - Architectural Sticky Scrolling */}
            <section className="lab-scroll-wrapper-v3 hidden md:block relative bg-mist text-stone-dark py-40" data-navbar-theme="dark">
                <div className="flex px-20 max-w-[1400px] mx-auto relative items-start">

                    {/* Left Side: Sticky Title */}
                    <div className="w-[40%] h-[70vh] sticky top-[15vh] flex flex-col justify-center">
                        <span className="font-display text-[10px] uppercase tracking-[0.5em] mb-8 block text-moss font-bold">The Laboratory</span>
                        <h2 className="font-display text-8xl font-bold uppercase leading-[0.85] mb-8">TECH <br /> STACK.</h2>
                        <p className="text-sage font-light max-w-xs">Inside our R&D facility where we merge ancient craft with future technology.</p>
                    </div>

                    {/* Right Side: Natural Scrolling Content */}
                    <div className="w-[60%] space-y-40 pl-24">
                        {[
                            { title: 'Robotic Milling', desc: 'Precision carving of complex basalt and stone forms using custom 7-axis robotic arms.', img: 'https://images.unsplash.com/photo-1761948467556-b308a6b01f3b?auto=format&fit=crop&q=80&w=1600' },
                            { title: 'LiDAR Mapping', desc: 'Surgical site analysis through 3D laser scanning to integrate structures into existing topographies.', img: 'https://images.unsplash.com/photo-1758727667351-bf372faa35b2?auto=format&fit=crop&q=80&w=1600' },
                            { title: 'Parametric BIM', desc: 'Real-time structural simulation that ensures zero-waste construction protocols.', img: 'https://images.unsplash.com/photo-1763420250988-9085a8bc5053?auto=format&fit=crop&q=80&w=1600' }
                        ].map((item, idx) => (
                            <div key={idx} className="lab-item-v3 group">
                                <div className="grid grid-cols-1 gap-12 items-start w-full">
                                    <div className="aspect-[16/9] bg-stone overflow-hidden shadow-2xl relative">
                                        <img src={item.img} className="w-full h-full object-cover" alt={item.title} />
                                        <div className="absolute inset-0 bg-dark/10 group-hover:bg-transparent transition-colors duration-700"></div>
                                    </div>
                                    <div className="pt-8">
                                        <div className="flex items-baseline gap-6 mb-4">
                                            <span className="font-display text-4xl font-bold opacity-10 text-stone-dark">0{idx + 1}</span>
                                            <h3 className="font-display text-4xl font-bold uppercase text-stone-dark tracking-tighter">{item.title}</h3>
                                        </div>
                                        <p className="text-sage font-light leading-relaxed text-lg max-w-xl">{item.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. THE COLLECTIVE GALLERY */}
            <section className="py-40 px-6 md:px-20 bg-stone">
                <div className="max-w-[1400px] mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
                        <h2 className="font-display text-5xl md:text-8xl font-bold uppercase leading-none tracking-tighter">THE <br /> CRAFTSMEN.</h2>
                        <div className="max-w-xs text-right">
                            <p className="text-sm text-sage font-light leading-relaxed">
                                A multi-disciplinary team of 42 specialists across Tokyo, London, and Berlin.
                            </p>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-1px bg-black/5 border border-black/5">
                        {[
                            { name: 'Kaito Tanaka', role: 'Principal / Tokyo', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800' },
                            { name: 'Elena Rossi', role: 'Director / London', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=800' },
                            { name: 'Marcus Voigt', role: 'Tech Lead / Berlin', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800' }
                        ].map((m) => (
                            <div key={m.name} className="group relative bg-stone p-8 md:p-12 overflow-hidden">
                                <div className="aspect-[4/5] overflow-hidden mb-8 relative transition-all duration-700">
                                    <img src={m.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={m.name} />
                                    <div className="absolute inset-0 border-[20px] border-stone pointer-events-none"></div>
                                </div>
                                <h4 className="font-display text-2xl font-bold uppercase mb-2">{m.name}</h4>
                                <p className="text-[10px] uppercase tracking-widest text-moss font-bold">{m.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. GLOBAL FOOTPRINT (TIMEZONE GRID) */}
            <section className="py-40 bg-oat text-dark px-6 md:px-20 border-y border-dark/5">
                <div className="max-w-[1400px] mx-auto">
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                city: 'TOKYO',
                                zone: 'GMT+9',
                                status: 'ACTIVE',
                                img: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80&w=800'
                            },
                            {
                                city: 'LONDON',
                                zone: 'GMT+0',
                                status: 'ACTIVE',
                                img: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=800'
                            },
                            {
                                city: 'BERLIN',
                                zone: 'GMT+1',
                                status: 'ACTIVE',
                                img: 'https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&q=80&w=800'
                            }
                        ].map((loc) => (
                            <div key={loc.city} className="border border-dark/5 overflow-hidden group hover:shadow-2xl transition-all duration-700 bg-white/40">
                                {/* City Image */}
                                <div className="aspect-[16/10] overflow-hidden relative">
                                    <img
                                        src={loc.img}
                                        alt={loc.city}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-dark/20 group-hover:bg-transparent transition-colors duration-500" />
                                </div>
                                {/* Card Content */}
                                <div className="p-8 md:p-10 flex flex-col justify-between h-[200px] bg-white group-hover:bg-stone transition-colors duration-500">
                                    <div className="flex justify-between items-start">
                                        <span className="font-display text-xs tracking-widest font-bold opacity-30 group-hover:opacity-100 transition-opacity">{loc.zone}</span>
                                        <span className="text-[8px] bg-moss px-2 py-1 text-white font-bold tracking-widest">{loc.status}</span>
                                    </div>
                                    <h3 className="font-display text-4xl md:text-5xl font-bold uppercase text-dark tracking-tight">{loc.city}</h3>
                                    <div className="flex items-center gap-4">
                                        <div className="w-8 h-px bg-dark/20 group-hover:bg-moss group-hover:w-12 transition-all duration-500" />
                                        <span className="font-display text-[10px] uppercase tracking-widest font-bold text-dark/60 group-hover:text-moss transition-colors">View Regional Studio</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 7. THE FINAL CALL */}
            <section className="py-60 px-6 text-center bg-stone">
                <div className="max-w-4xl mx-auto">
                    <span className="font-display text-[10px] uppercase tracking-[0.5em] mb-12 block text-moss font-bold">Contact Phase</span>
                    <h2 className="font-display text-5xl md:text-[8vw] font-bold uppercase mb-16 leading-[0.8] tracking-tighter">
                        BUILD <br /> THE <br /> UNBUILDABLE.
                    </h2>
                    <Link href="/contact" className="inline-block font-display text-[10px] uppercase tracking-[0.3em] bg-dark text-stone px-20 py-8 hover:bg-moss transition-all font-bold rounded-sm shadow-2xl">
                        Start Your Project
                    </Link>
                </div>
            </section>

            <style jsx>{`
        .char {
          will-change: transform, opacity;
        }
        .aperture-reveal {
          will-change: clip-path;
        }
        .lab-item-v3 {
          will-change: transform, opacity;
        }
      `}</style>
        </div>
    );
}

export default function Studio() {
    return <StudioContent />;
}
