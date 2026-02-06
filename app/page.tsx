'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { PROJECTS, TESTIMONIALS, FAQS, SERVICES } from '@/lib/constants';
import { useGSAP } from '@gsap/react';

const homeImageUrl = "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=2400";

gsap.registerPlugin(ScrollTrigger);

// Separate component to isolate GSAP logic from page props to prevent Next.js 15 enumeration errors
function HomeContent() {
  const heroImgRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Initial hidden states to prevent flash of unstyled content
    gsap.set(['.reveal-sec', '.card-item'], { opacity: 0 });

    // IMPORTANT: Reset hero elements to hidden state on every mount
    // This ensures animation works on navigation back to home page
    gsap.set('.hero-line span', { y: '100%' });
    gsap.set('.hero-fade', { opacity: 0 });

    const startHeroAnimations = () => {
      // Animate hero text - slides up from y:100% to y:0
      gsap.to('.hero-line span', {
        y: 0,
        stagger: 0.1,
        duration: 1.5,
        ease: 'power4.out',
        delay: 0.2
      });
      // Fade in the subtitle and button
      gsap.to('.hero-fade', {
        opacity: 1,
        duration: 1,
        delay: 0.6
      });
    };

    // Listen for custom event from Preloader
    const handleLoaderFinished = () => {
      // Mark that preloader has finished in this session
      sessionStorage.setItem('preloaderFinished', 'true');
      startHeroAnimations();
    };

    window.addEventListener('loaderFinished', handleLoaderFinished);

    // ScrollTrigger animations
    // Use a small delay for ScrollTrigger setup to ensure layout is settled
    const stTimeout = setTimeout(() => {
      gsap.to(heroImgRef.current, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: heroImgRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });

      // Reveal animations for sections
      const sections = gsap.utils.toArray('.reveal-sec');
      sections.forEach((sec: any) => {
        gsap.fromTo(sec,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sec,
              start: 'top 85%',
            }
          }
        );
      });

      const cards = gsap.utils.toArray('.card-item');
      cards.forEach((card: any, i: number) => {
        gsap.set(card, { opacity: 1 }); // Ensure visibility for ScrollTrigger logic
        const nextCard = cards[i + 1];
        if (nextCard) {
          gsap.to(card.querySelector('.card-inner'), {
            scale: 0.9,
            opacity: 0.3,
            ease: "none",
            scrollTrigger: {
              trigger: nextCard as any,
              start: "top bottom",
              end: "top 10vh",
              scrub: true
            }
          });
        }
      });

      // Counting Animation for Statistics
      const statNumbers = gsap.utils.toArray('.stat-number');
      statNumbers.forEach((num: any) => {
        const target = parseInt(num.getAttribute('data-target') || '0');
        const suffix = num.getAttribute('data-suffix') || '';
        const obj = { value: 0 };

        gsap.to(obj, {
          value: target,
          duration: 2.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: num,
            start: 'top 90%',
            toggleActions: 'play none none none'
          },
          onUpdate: () => {
            num.innerText = Math.ceil(obj.value) + suffix;
          }
        });
      });

      ScrollTrigger.refresh();
    }, 100);

    // Check if preloader already finished (client navigation case)
    // Use a small delay to ensure DOM is ready
    const navigationCheckTimeout = setTimeout(() => {
      const preloaderFinished = sessionStorage.getItem('preloaderFinished');
      if (preloaderFinished === 'true') {
        // Preloader already ran in this session, start hero animation immediately
        startHeroAnimations();
      }
    }, 50);

    return () => {
      window.removeEventListener('loaderFinished', handleLoaderFinished);
      clearTimeout(stTimeout);
      clearTimeout(navigationCheckTimeout);
    };
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="bg-stone font-body">
      {/* 1. Hero Section */}
      <section className="hero-section w-full relative flex items-center justify-center overflow-hidden" data-navbar-theme="dark">
        <div ref={heroImgRef as any} className="hero-bg-image absolute top-0 left-0 w-full h-full brightness-[0.6]">
          <Image
            src={homeImageUrl}
            fill
            priority
            sizes="100vw"
            quality={90}
            className="object-cover"
            alt="Hero"
          />
        </div>
        <div className="relative z-10 text-center text-white mix-blend-difference px-6">
          <h1 className="font-display text-[10vw] md:text-[12vw] leading-none hero-line overflow-hidden font-semibold">
            <span className="block translate-y-full">CONCRETE</span>
          </h1>
          <h1 className="font-display text-[10vw] md:text-[12vw] leading-none hero-line overflow-hidden font-semibold">
            <span className="block translate-y-full">DREAMS</span>
          </h1>
          <div className="mt-8 flex flex-col items-center gap-6 hero-fade opacity-0">
            <p className="text-xs md:text-sm uppercase tracking-[0.5em] font-light">Defining the architecture of tomorrow</p>
            <div className="flex gap-4">
              <Link href="/contact" className="px-8 py-4 bg-white text-dark text-[10px] uppercase tracking-widest hover:bg-moss hover:text-white transition-all duration-300 font-bold">
                Explore the Vision
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About Us Section */}
      <section className="py-32 px-6 md:px-20 reveal-sec">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <div className="text-[10px] uppercase tracking-[0.3em] mb-6 text-moss font-bold font-display">About TERRAFORM</div>
              <h2 className="font-display text-4xl md:text-6xl leading-tight font-medium uppercase">
                WE CRAFT SPACES <br /> THAT ECHO <br /> <span className="text-accent">HUMANITY.</span>
              </h2>
            </div>
            <div className="pt-4 md:pt-24">
              <p className="text-lg md:text-xl font-light leading-relaxed text-sage mb-8">
                Founded in 2024, our studio operates at the intersection of raw brutality and biophilic warmth. We don&apos;t just build structures; we curate atmospheres that respond to the soul.
              </p>
              <Link href="/studio" className="text-[10px] uppercase tracking-widest border-b border-dark pb-2 hover:text-moss hover:border-moss transition-colors font-bold">
                Our Studio Philosophy
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Projects Section (Moved Up) */}
      <section className="bg-oat text-dark pt-0 pb-32">
        <div className="text-center mb-24 px-6 reveal-sec">
          <div className="text-[10px] uppercase tracking-widest mb-4 opacity-50 font-bold">The Portfolio</div>
          <h2 className="font-display text-4xl md:text-7xl uppercase font-medium">Selected Interventions</h2>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative pb-12">
          {PROJECTS.slice(0, 3).map((project, idx) => (
            <div key={project.id} className="card-item sticky top-[15vh] h-[75vh] mb-[10vh]">
              <div className="card-inner w-full h-full bg-white text-dark border border-dark/5 grid md:grid-cols-[1fr_1.3fr] overflow-hidden shadow-2xl rounded-sm">
                <div className="p-8 md:p-16 flex flex-col justify-between">
                  <div>
                    <div className="font-display text-5xl mb-4 opacity-10 font-bold">0{idx + 1}</div>
                    <h3 className="text-2xl md:text-4xl font-display mb-4 uppercase font-medium">{project.title}</h3>
                    <p className="text-[10px] uppercase tracking-widest text-moss font-bold mb-4 font-display">{project.category} / {project.year}</p>
                    <p className="text-sm opacity-60 font-light leading-relaxed mb-6 hidden md:block">{project.description}</p>
                  </div>
                  <Link href={`/projects/${project.id}`} className="text-[10px] uppercase tracking-widest border-b border-dark/10 pb-2 w-max hover:border-moss hover:text-moss transition-colors font-bold">
                    Explore Case Study
                  </Link>
                </div>
                <div className="relative overflow-hidden group">
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-[2s] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-dark/5 group-hover:bg-transparent transition-colors duration-500"></div>
                </div>
              </div>
            </div>
          ))}

          {/* View All Projects Button */}
          <div className="reveal-sec flex justify-center mt-20">
            <Link
              href="/projects"
              className="group relative px-12 py-5 bg-dark text-white text-[10px] uppercase tracking-[0.3em] font-bold overflow-hidden transition-all duration-500 hover:bg-moss"
            >
              <span className="relative z-10">Discover All Projects</span>
              <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Services Section (Refined) */}
      <section className="py-24 px-6 md:px-20 reveal-sec bg-white text-dark">
        <div className="max-w-7xl mx-auto">
          <div className="text-[10px] uppercase tracking-[0.3em] mb-16 text-moss font-bold font-display text-center">Our Expertise</div>
          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <div key={service.id} className="group border border-dark/5 p-8 hover:border-moss/30 hover:shadow-[0_20px_40px_-5px_rgba(0,0,0,0.05)] transition-all duration-500 bg-white relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-moss scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

                <div className="text-[10px] opacity-40 mb-6 font-mono flex justify-between items-center">
                  <span>0{index + 1}</span>
                  <span className="w-8 h-[1px] bg-dark/20 group-hover:w-16 group-hover:bg-moss transition-all duration-500"></span>
                </div>

                <h3 className="font-display text-3xl uppercase mb-6 font-medium group-hover:text-moss transition-colors duration-300 tracking-tight">{service.title}</h3>
                <p className="text-sm opacity-60 leading-relaxed mb-8 min-h-[80px] font-light">{service.description}</p>

                <ul className="space-y-3 pt-6 border-t border-dark/5">
                  {service.deliverables.slice(0, 3).map((item, i) => (
                    <li key={i} className="text-[10px] uppercase tracking-widest opacity-80 flex items-center gap-3">
                      <span className="w-1.5 h-1.5 border border-moss rounded-full group-hover:bg-moss transition-colors duration-300"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Process Section (Accordion Implementation - Bright Mode) */}
      <section className="py-0 bg-white text-dark reveal-sec border-y border-dark/5">
        <div className="h-[80vh] flex flex-col md:flex-row w-full overflow-hidden">

          {/* Step 1: Discovery */}
          <div className="group relative flex-1 border-r border-dark/10 hover:flex-[2] transition-[flex] duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] flex flex-col justify-end p-8 md:p-12 overflow-hidden bg-oat/20">
            <Image
              src="https://images.unsplash.com/photo-1506784365847-bbad939e9335?q=80&w=2400"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover opacity-100 transition-transform duration-700 group-hover:scale-105"
              alt="Discovery"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-700"></div>

            <div className="relative z-10 translate-y-8 group-hover:translate-y-0 transition-transform duration-700">
              <div className="text-6xl font-display mb-4 text-dark/10 group-hover:text-moss/20 transition-colors">01</div>
              <h3 className="text-2xl md:text-4xl uppercase font-medium mb-4 text-dark group-hover:text-moss transition-colors">Discovery</h3>
              <p className="text-sm md:text-base opacity-0 group-hover:opacity-80 transition-opacity duration-500 delay-100 max-w-md font-light leading-relaxed transform translate-y-4 group-hover:translate-y-0 text-dark/80">
                We begin with deep topographical analysis and cultural immersion. We challenge the initial brief to uncover the true question behind the project.
              </p>
            </div>
          </div>

          {/* Step 2: Conception */}
          <div className="group relative flex-1 border-r border-dark/10 hover:flex-[2] transition-[flex] duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] flex flex-col justify-end p-8 md:p-12 overflow-hidden bg-oat/20">
            <Image
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2400"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover opacity-100 transition-transform duration-700 group-hover:scale-105"
              alt="Conception"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-700"></div>

            <div className="relative z-10 translate-y-8 group-hover:translate-y-0 transition-transform duration-700">
              <div className="text-6xl font-display mb-4 text-dark/10 group-hover:text-moss/20 transition-colors">02</div>
              <h3 className="text-2xl md:text-4xl uppercase font-medium mb-4 text-dark group-hover:text-moss transition-colors">Conception</h3>
              <p className="text-sm md:text-base opacity-0 group-hover:opacity-80 transition-opacity duration-500 delay-100 max-w-md font-light leading-relaxed transform translate-y-4 group-hover:translate-y-0 text-dark/80">
                Iterative modeling, material testing, and light studies. We break the form repeatedly until it fully justifies its existence.
              </p>
            </div>
          </div>

          {/* Step 3: Realization */}
          <div className="group relative flex-1 border-dark/10 hover:flex-[2] transition-[flex] duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] flex flex-col justify-end p-8 md:p-12 overflow-hidden bg-oat/20">
            <Image
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2400"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover opacity-100 transition-transform duration-700 group-hover:scale-105"
              alt="Realization"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-700"></div>

            <div className="relative z-10 translate-y-8 group-hover:translate-y-0 transition-transform duration-700">
              <div className="text-6xl font-display mb-4 text-dark/10 group-hover:text-moss/20 transition-colors">03</div>
              <h3 className="text-2xl md:text-4xl uppercase font-medium mb-4 text-dark group-hover:text-moss transition-colors">Realization</h3>
              <p className="text-sm md:text-base opacity-0 group-hover:opacity-80 transition-opacity duration-500 delay-100 max-w-md font-light leading-relaxed transform translate-y-4 group-hover:translate-y-0 text-dark/80">
                Precision execution. We remain on site to ensure the transition from digital dream to tangible, concrete reality is seamless.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 6. Success Strip */}
      <section className="py-24 bg-white text-dark reveal-sec border-y border-dark/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div className="flex flex-col gap-2">
            <span className="font-display text-3xl md:text-5xl font-semibold stat-number" data-target="12" data-suffix="+">12+</span>
            <span className="text-[8px] uppercase tracking-[0.2em] opacity-40 font-bold">Years of Precision</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-display text-3xl md:text-5xl font-semibold stat-number" data-target="45">45</span>
            <span className="text-[8px] uppercase tracking-[0.2em] opacity-40 font-bold">Global Accolades</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-display text-3xl md:text-5xl font-semibold stat-number" data-target="80" data-suffix="k">80k</span>
            <span className="text-[8px] uppercase tracking-[0.2em] opacity-40 font-bold">Sqm Living Space</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-display text-3xl md:text-5xl font-semibold stat-number" data-target="100" data-suffix="%">100%</span>
            <span className="text-[8px] uppercase tracking-[0.2em] opacity-40 font-bold">Vision Delivery</span>
          </div>
        </div>
      </section>

      {/* 7. Green Marquee Strip (Moved Down) */}
      <section className="bg-moss text-white overflow-hidden py-8 border-y border-white/5 relative z-20">
        <div className="flex whitespace-nowrap">
          <div className="flex animate-marquee-fast uppercase font-display text-[10px] md:text-xs tracking-[0.4em] items-center font-medium">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center gap-12 px-6">
                <span>Design</span> <span>•</span>
                <span>Biophilic Spaces</span> <span>•</span>
                <span>Sustainable Living</span> <span>•</span>
                <span>Residential</span> <span>•</span>
                <span>Commercial</span> <span>•</span>
                <span>Retail</span> <span>•</span>
                <span>Cultural</span> <span>•</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Testimonials Section */}
      <section className="py-32 bg-oat" id="testimonials">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20 reveal-sec">
            <div className="text-[10px] uppercase tracking-[0.5em] mb-6 text-moss font-bold font-display">Word of Mouth</div>
            <h2 className="font-display text-4xl md:text-7xl uppercase font-medium tracking-tight">Client Perspectives</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className="testimonial-card flex flex-col justify-between p-10 md:p-14 bg-white border border-white/5 rounded-sm shadow-[0_4px_20px_-5px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_30px_-5px_rgba(0,0,0,0.1)] transition-all duration-500 overflow-hidden relative group cursor-default reveal-sec"
              >
                <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity duration-700 pointer-events-none">
                  <svg width="60" height="40" viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="fill-moss">
                    <path d="M0 40V22.5806C0 14.6237 2.15054 8.70968 6.45161 4.83871C10.8602 0.860215 17.5269 -0.645161 26.4516 0.322581V9.35484C21.6129 9.03226 18.2796 9.89247 16.4516 11.9355C14.7312 13.9785 13.871 17.5269 13.871 22.5806H26.4516V40H0ZM33.5484 40V22.5806C33.5484 14.6237 35.6989 8.70968 40 4.83871C44.4086 0.860215 51.0753 -0.645161 60 0.322581V9.35484C55.1613 9.03226 51.828 9.89247 50 11.9355C48.2796 13.9785 47.4194 17.5269 47.4194 22.5806H60V40H33.5484Z" />
                  </svg>
                </div>
                <p className="text-xl md:text-3xl font-light italic mb-12 leading-relaxed text-dark relative z-10">&quot;{t.quote}&quot;</p>
                <div className="relative z-10">
                  <p className="font-display text-base md:text-lg mb-1 font-semibold text-dark">{t.author}</p>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-moss font-bold">Resident of {t.project}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ Section */}
      <section className="py-32 px-6 max-w-5xl mx-auto" id="faq">
        <div className="text-center mb-24 reveal-sec">
          <div className="text-[10px] uppercase tracking-[0.6em] mb-6 text-moss font-bold font-display">Clarifications</div>
          <h2 className="font-display text-4xl md:text-7xl uppercase font-medium tracking-tight">Knowledge Base</h2>
        </div>
        <div className="space-y-4">
          {FAQS.map((f, i) => (
            <div
              key={i}
              className={`faq-item border-b border-dark/10 reveal-sec group transition-colors duration-500 overflow-hidden`}
              onClick={(e) => {
                const answer = e.currentTarget.querySelector('.faq-answer');
                const icon = e.currentTarget.querySelector('.faq-icon');
                const isOpen = e.currentTarget.classList.contains('is-open');

                // Close other items
                document.querySelectorAll('.faq-item.is-open').forEach((item) => {
                  if (item !== e.currentTarget) {
                    gsap.to(item.querySelector('.faq-answer'), { height: 0, duration: 0.6, ease: 'power4.inOut' });
                    gsap.to(item.querySelector('.faq-icon'), { rotate: 0, duration: 0.6, ease: 'power4.inOut' });
                    item.classList.remove('is-open');
                  }
                });

                if (isOpen) {
                  gsap.to(answer, { height: 0, duration: 0.6, ease: 'power4.inOut' });
                  gsap.to(icon, { rotate: 0, duration: 0.6, ease: 'power4.inOut' });
                  e.currentTarget.classList.remove('is-open');
                } else {
                  gsap.to(answer, { height: 'auto', duration: 0.6, ease: 'power4.inOut' });
                  gsap.to(icon, { rotate: 45, duration: 0.6, ease: 'power4.inOut' });
                  e.currentTarget.classList.add('is-open');
                }
              }}
            >
              <div className="flex items-center justify-between py-10 cursor-pointer group-hover:px-4 transition-all duration-500">
                <h3 className="font-display text-base md:text-xl uppercase tracking-tight font-medium text-dark">{f.q}</h3>
                <div className="faq-icon text-2xl font-light text-moss transition-transform duration-500">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 4V20M4 12H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <div className="faq-answer h-0 overflow-hidden">
                <div className="pb-12 md:pr-40">
                  <p className="text-sage font-light leading-relaxed text-lg italic">&quot;{f.a}&quot;</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function Home() {
  return <HomeContent />;
}
