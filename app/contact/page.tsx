'use client';

import React, { useEffect, useRef, useState, use } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Link from 'next/link';

// Separate component to isolate GSAP logic from page props to prevent Next.js 15 enumeration errors
function ContactContent() {
    const [submitted, setSubmitted] = useState(false);
    const [activePath, setActivePath] = useState<'form' | 'call'>('form');
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.from('.contact-title span', {
            yPercent: 100,
            stagger: 0.1,
            duration: 1.2,
            ease: 'expo.out'
        });

        gsap.from('.contact-reveal', {
            opacity: 0,
            y: 30,
            stagger: 0.1,
            duration: 1,
            ease: 'power3.out',
            delay: 0.5
        });
    }, { scope: containerRef });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        gsap.to('.contact-form-container', {
            opacity: 0,
            scale: 0.95,
            duration: 0.5,
            onComplete: () => setSubmitted(true)
        });
    };

    return (
        <div ref={containerRef} className="pt-32 md:pt-40 pb-20 bg-stone min-h-screen text-dark font-body overflow-x-hidden relative">
            {/* Background Blueprint Grid */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none overflow-hidden select-none">
                <svg width="100%" height="100%">
                    <defs>
                        <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
                            <path d="M 100 0 L 0 0 0 100" fill="none" stroke="currentColor" strokeWidth="1" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
            </div>

            <div className="px-6 md:px-20 max-w-[1600px] mx-auto relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">

                    {/* Left Column: Context & Global Presence */}
                    <div className="lg:sticky lg:top-32">
                        <span className="font-display text-[10px] uppercase tracking-[0.6em] mb-8 block text-moss font-bold contact-reveal">Inquiry Protocol</span>
                        <h1 className="contact-title font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[0.85] uppercase tracking-tighter mb-8" data-navbar-theme="dark">
                            <div className="overflow-hidden"><span className="block">INITIATE</span></div>
                            <div className="overflow-hidden"><span className="block text-moss">PHASE 01.</span></div>
                        </h1>

                        <p className="text-lg md:text-xl text-gray-500 font-light leading-relaxed mb-12 max-w-md contact-reveal">
                            We select a limited number of projects each year to ensure architectural <span className="text-dark font-normal italic">absolute precision</span>.
                        </p>

                        <div className="space-y-10 contact-reveal">
                            <div className="grid grid-cols-2 gap-8">
                                <div>
                                    <h3 className="font-display text-[10px] uppercase tracking-widest font-bold mb-4 opacity-30">Studio Hubs</h3>
                                    <div className="space-y-2 text-sm font-light">
                                        <p>TOKYO / Minato</p>
                                        <p>LONDON / Shoreditch</p>
                                        <p>BERLIN / Mitte</p>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-display text-[10px] uppercase tracking-widest font-bold mb-4 opacity-30">Direct</h3>
                                    <div className="space-y-2 text-sm font-light">
                                        <p>hello@terraform.com</p>
                                        <p>+44 20 7946 0123</p>
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 border-l-2 border-moss bg-white/50">
                                <h3 className="font-display text-[10px] uppercase tracking-widest font-bold mb-3 opacity-30">Current Load</h3>
                                <p className="text-sm font-light text-gray-500">Currently accepting residential commissions for Q4 2025.</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Interaction Form */}
                    <div>
                        <div className="flex gap-1 mb-12 bg-black/5 p-1 w-max rounded-sm contact-reveal">
                            <button
                                onClick={() => setActivePath('form')}
                                className={`px-10 py-4 font-display text-[10px] uppercase tracking-widest transition-all font-bold ${activePath === 'form' ? 'bg-dark text-stone shadow-xl' : 'opacity-40 hover:opacity-100'}`}
                            >
                                Project Brief
                            </button>
                            <button
                                onClick={() => setActivePath('call')}
                                className={`px-10 py-4 font-display text-[10px] uppercase tracking-widest transition-all font-bold ${activePath === 'call' ? 'bg-dark text-stone shadow-xl' : 'opacity-40 hover:opacity-100'}`}
                            >
                                Sync Call
                            </button>
                        </div>

                        <div className="contact-form-container relative">
                            {activePath === 'form' ? (
                                submitted ? (
                                    <div className="py-20 text-center border border-black/5 bg-white/80 shadow-2xl">
                                        <div className="w-24 h-24 bg-moss mx-auto mb-10 flex items-center justify-center">
                                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                        </div>
                                        <h2 className="font-display text-4xl font-bold uppercase mb-4">Transmission Received</h2>
                                        <p className="text-gray-500 font-light mb-12">Our Principal Architect will review your brief within 24 hours.</p>
                                        <button
                                            onClick={() => setSubmitted(false)}
                                            className="font-display text-[10px] uppercase tracking-widest border-b border-black pb-2 hover:text-moss hover:border-moss transition-colors font-bold"
                                        >
                                            Log Another Project
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-12 bg-white/90 p-8 md:p-16 border border-black/5 shadow-2xl">
                                        <div className="grid md:grid-cols-2 gap-12">
                                            <div className="group relative">
                                                <label className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-30 mb-2 block transition-all group-focus-within:opacity-100 group-focus-within:text-moss">01. Name</label>
                                                <input required type="text" className="w-full bg-transparent border-b border-black/10 py-4 outline-none focus:border-moss transition-all placeholder:text-gray-300 font-bold" placeholder="Identity" />
                                            </div>
                                            <div className="group relative">
                                                <label className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-30 mb-2 block transition-all group-focus-within:opacity-100 group-focus-within:text-moss">02. Email</label>
                                                <input required type="email" className="w-full bg-transparent border-b border-black/10 py-4 outline-none focus:border-moss transition-all placeholder:text-gray-300 font-bold" placeholder="Communication" />
                                            </div>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-12">
                                            <div className="group relative">
                                                <label className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-30 mb-2 block transition-all group-focus-within:opacity-100 group-focus-within:text-moss">03. Project Typology</label>
                                                <select aria-label="Project Typology" className="w-full bg-transparent border-b border-black/10 py-4 outline-none focus:border-moss transition-all cursor-pointer font-bold">
                                                    <option>High-End Residential</option>
                                                    <option>Commercial Landmark</option>
                                                    <option>Interior Intervention</option>
                                                    <option>Other</option>
                                                </select>
                                            </div>
                                            <div className="group relative">
                                                <label className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-30 mb-2 block transition-all group-focus-within:opacity-100 group-focus-within:text-moss">04. Geographic Site</label>
                                                <input required type="text" className="w-full bg-transparent border-b border-black/10 py-4 outline-none focus:border-moss transition-all placeholder:text-gray-300 font-bold" placeholder="City, Country" />
                                            </div>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-12">
                                            <div className="group relative">
                                                <label className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-30 mb-2 block transition-all group-focus-within:opacity-100 group-focus-within:text-moss">05. Budget Spectrum</label>
                                                <select aria-label="Budget Spectrum" className="w-full bg-transparent border-b border-black/10 py-4 outline-none focus:border-moss transition-all cursor-pointer font-bold">
                                                    <option>$750k - $1.5M</option>
                                                    <option>$1.5M - $5M</option>
                                                    <option>$5M - $10M</option>
                                                    <option>$10M+</option>
                                                </select>
                                            </div>
                                            <div className="group relative">
                                                <label className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-30 mb-2 block transition-all group-focus-within:opacity-100 group-focus-within:text-moss">06. Target Realization</label>
                                                <select aria-label="Target Realization" className="w-full bg-transparent border-b border-black/10 py-4 outline-none focus:border-moss transition-all cursor-pointer font-bold">
                                                    <option>ASAP</option>
                                                    <option>12-18 Months</option>
                                                    <option>Multi-Year Vision</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="group relative">
                                            <label className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-30 mb-2 block transition-all group-focus-within:opacity-100 group-focus-within:text-moss">07. Architectural Narrative</label>
                                            <textarea rows={4} className="w-full bg-transparent border-b border-black/10 py-4 outline-none focus:border-moss transition-all resize-none placeholder:text-gray-300 font-bold" placeholder="Briefly describe the soul of the project..."></textarea>
                                        </div>

                                        <button type="submit" className="group relative w-full overflow-hidden bg-dark text-stone py-8 font-display text-[10px] tracking-[0.4em] font-bold uppercase">
                                            <span className="relative z-10 transition-transform duration-500 group-hover:-translate-y-full block">TRANSMIT BRIEF</span>
                                            <span className="absolute inset-0 bg-moss translate-y-full group-hover:translate-y-0 transition-transform duration-500 flex items-center justify-center">INITIATE CONNECTION</span>
                                        </button>
                                    </form>
                                )
                            ) : (
                                <div className="bg-white/90 p-8 md:p-20 border border-black/5 shadow-2xl text-center">
                                    <h2 className="font-display text-4xl md:text-6xl font-bold uppercase mb-8 leading-none">DIRECT <br /> DIALOGUE.</h2>
                                    <p className="text-gray-500 font-light mb-16 max-w-sm mx-auto text-lg">Select a coordinate for a surgical architectural review. Our design sessions are the foundation of structural truth.</p>

                                    <div className="flex flex-col gap-6 mb-16">
                                        <div className="p-12 border border-black/5 bg-stone/20 hover:bg-moss/5 transition-all cursor-pointer text-left group relative overflow-hidden">
                                            <div className="relative z-10">
                                                <div className="font-display text-xl font-bold mb-2">Book Discovery Session</div>
                                                <div className="text-[10px] opacity-40 uppercase tracking-widest mb-6">45 MINS • SYNC VIA GOOGLE MEET</div>
                                                <div className="flex items-center gap-4">
                                                    <span className="w-12 h-px bg-moss"></span>
                                                    <span className="font-display text-[10px] font-bold tracking-widest group-hover:translate-x-2 transition-transform">OPEN CALENDAR PROTOCOL</span>
                                                </div>
                                            </div>
                                            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-20 transition-opacity">
                                                <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                            </div>
                                        </div>

                                        <div className="p-8 border border-black/5 flex flex-col md:flex-row justify-between items-center gap-8 bg-white/40">
                                            <div className="text-left">
                                                <h3 className="font-display text-[10px] uppercase tracking-widest font-bold opacity-30 mb-2">Quick Coordination</h3>
                                                <p className="text-xl font-bold">hello@terraform.com</p>
                                            </div>
                                            <a href="mailto:hello@terraform.com" className="bg-dark text-stone px-8 py-4 font-display text-[10px] font-bold tracking-widest uppercase hover:bg-moss transition-colors">
                                                Send Direct Mail
                                            </a>
                                        </div>
                                    </div>

                                    <div className="font-display text-[10px] uppercase tracking-widest opacity-20 mb-4">[ SCHEDULING INTERFACE SECURED ]</div>
                                    <div className="w-full h-px bg-black/5"></div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Text Parallax */}
            <div className="mt-40 pointer-events-none select-none opacity-[0.02]">
                <div className="font-display text-[30vw] font-bold leading-none whitespace-nowrap">TERRAFORM</div>
            </div>
        </div>
    );
}

export default function Contact() {
    return <ContactContent />;
}
