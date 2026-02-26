'use client';

import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { usePathname } from 'next/navigation';

const Preloader: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const counterRef = useRef<HTMLDivElement>(null);
    const logoRef = useRef<SVGSVGElement>(null);

    const pathname = usePathname();
    const [displayWord, setDisplayWord] = useState('TERRAFORM');

    useGSAP(() => {
        // Determine the word based on pathname
        let newWord = 'TERRAFORM';
        if (pathname === '/') newWord = 'TERRAFORM';
        else if (pathname?.startsWith('/projects')) newWord = 'PROJECTS';
        else if (pathname?.startsWith('/services')) newWord = 'SERVICES';
        else if (pathname?.startsWith('/process')) newWord = 'PROCESS';
        else if (pathname?.startsWith('/studio')) newWord = 'STUDIO';
        else if (pathname?.startsWith('/contact')) newWord = 'CONTACT';

        setDisplayWord(newWord);

        const tl = gsap.timeline({
            onComplete: () => {
                setTimeout(() => {
                    // Dispatch event for any other components waiting for loader to finish
                    window.dispatchEvent(new CustomEvent('loaderFinished'));
                }, 100);
            }
        });

        // Reset positions immediately before playing
        gsap.set(containerRef.current, { yPercent: 0, autoAlpha: 1 });

        gsap.set(logoRef.current?.querySelectorAll('path') || [], {
            opacity: 0,
        });

        // Need to reset text completely
        gsap.set(textRef.current?.querySelectorAll('.char') || [], {
            y: 100,
            opacity: 0,
        });

        const loadObj = { progress: 0 };

        // If it's not the home page, we can make it slightly faster
        const isHome = pathname === '/';
        const numDuration = isHome ? 2.5 : 0.6;
        const logoDuration = isHome ? 1.5 : 0.5;
        const textDuration = isHome ? 1.0 : 0.4;

        tl.to(loadObj, {
            progress: 100,
            duration: numDuration,
            ease: "power2.inOut",
            onUpdate: () => {
                if (counterRef.current) {
                    counterRef.current.innerText = Math.round(loadObj.progress).toString().padStart(2, '0');
                }
            }
        }, 0)
            // Fade in logo elements slowly
            .to(logoRef.current?.querySelectorAll('path') || [], {
                opacity: 1,
                duration: logoDuration,
                stagger: isHome ? 0.15 : 0.05,
                ease: "power2.out"
            }, 0.2)
            // Animate text up
            .to(textRef.current?.querySelectorAll('.char') || [], {
                y: 0,
                opacity: 1,
                duration: textDuration,
                stagger: isHome ? 0.05 : 0.02,
                ease: "expo.out"
            }, isHome ? 0.5 : 0.3)
            // Keep it for a moment, then slide up and disappear
            .to(containerRef.current, {
                yPercent: -100,
                duration: isHome ? 1.2 : 0.6,
                ease: "expo.inOut"
            }, isHome ? "+=0.5" : "+=0.2");

    }, { dependencies: [pathname], scope: containerRef });

    const chars = displayWord.split('');

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-[999999] bg-dark text-stone flex flex-col justify-between p-6 md:p-12 overflow-hidden pointer-events-auto"
        >
            <div className="flex justify-between items-start w-full font-display uppercase tracking-widest text-xs opacity-70">
                <div>Studio<br />Architecture</div>
                <div className="text-right">Future<br />Living</div>
            </div>

            <div className="absolute inset-0 flex flex-col items-center justify-center gap-8">
                <svg
                    ref={logoRef}
                    width="60"
                    height="60"
                    viewBox="0 0 40 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="mb-2"
                >
                    <path d="M6 8H18V14H6V8Z" fill="currentColor" />
                    <path d="M22 8H34V14H22V8Z" fill="currentColor" fillOpacity="0.4" />
                    <path d="M14 16H18V32H14V16Z" fill="currentColor" />
                    <path d="M22 16H26V26H22V16Z" fill="currentColor" fillOpacity="0.4" />
                    <path d="M22 28H26V32H22V28Z" fill="currentColor" />
                </svg>

                <div
                    ref={textRef}
                    className="font-display text-5xl md:text-8xl font-bold tracking-tighter flex overflow-hidden pb-4"
                >
                    {chars.map((char, i) => (
                        <span key={i} className="char inline-block">{char}</span>
                    ))}
                </div>
            </div>

            <div className="flex justify-between items-end w-full">
                <div className="font-display text-xs tracking-widest uppercase opacity-70 mb-2">
                    Loading
                </div>
                <div className="font-display text-6xl md:text-9xl font-light tracking-tighter tabular-nums flex items-baseline leading-none">
                    <span ref={counterRef}>00</span>
                    <span className="text-xl md:text-4xl ml-2 opacity-50">%</span>
                </div>
            </div>
        </div>
    );
};

export default Preloader;
