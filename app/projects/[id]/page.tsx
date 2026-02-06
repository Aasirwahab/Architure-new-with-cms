'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { PROJECTS } from '@/lib/constants';

interface ProjectDetailContentProps {
    project: any;
}

// Separate component to isolate logic from page props for Next.js 15 consistency
function ProjectDetailContent({ project }: ProjectDetailContentProps) {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [project.id]);

    return (
        <div className="bg-stone min-h-screen">
            <section className="h-[70vh] relative overflow-hidden">
                <Image
                    src={project.imageUrl}
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover"
                    alt={project.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent"></div>
                <div className="absolute bottom-20 left-6 md:left-20">
                    <h1 className="font-display text-4xl md:text-7xl text-stone mb-4 font-bold uppercase tracking-tighter">{project.title}</h1>
                    <div className="flex gap-8 text-[10px] uppercase tracking-widest text-stone/70 font-bold">
                        <span>{project.location}</span>
                        <span>{project.year}</span>
                        <span>{project.category}</span>
                    </div>
                </div>
            </section>

            <section className="py-12 px-6 md:px-20 border-b border-black/10 bg-white/80 sticky top-0 z-30 flex flex-wrap gap-12 text-[10px] uppercase tracking-widest font-bold">
                <div><span className="opacity-40">Client</span> Private</div>
                <div><span className="opacity-40">Size</span> {project.size}</div>
                <div><span className="opacity-40">Stage</span> {project.stage}</div>
                <div><span className="opacity-40">Year</span> {project.year}</div>
            </section>

            <section className="py-32 px-6 md:px-20 max-w-[1400px] mx-auto grid md:grid-cols-3 gap-20">
                <div className="md:col-span-2">
                    <div className="mb-20">
                        <h2 className="font-display text-xs uppercase tracking-widest text-moss mb-8 font-bold">The Brief</h2>
                        <p className="text-2xl font-light leading-relaxed text-gray-800 italic">
                            &quot;{project.brief}&quot;
                        </p>
                    </div>

                    <div className="mb-20 grid md:grid-cols-2 gap-12">
                        <div>
                            <h3 className="font-display text-[10px] uppercase tracking-widest mb-4 opacity-40 font-bold">Constraints</h3>
                            <p className="text-gray-600 font-light leading-relaxed">{project.constraints}</p>
                        </div>
                        <div>
                            <h3 className="font-display text-[10px] uppercase tracking-widest mb-4 opacity-40 font-bold">Approach</h3>
                            <p className="text-gray-600 font-light leading-relaxed">{project.approach}</p>
                        </div>
                    </div>

                    <div className="mb-20">
                        <h2 className="font-display text-xs uppercase tracking-widest text-moss mb-8 font-bold">Solution</h2>
                        <p className="text-xl font-light leading-relaxed text-gray-600 mb-8">{project.solution}</p>
                        <p className="text-xl font-light leading-relaxed text-gray-600">{project.description}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="aspect-square relative overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                            <Image
                                src="https://images.unsplash.com/photo-1763420250988-9085a8bc5053?q=80&w=2070"
                                fill
                                sizes="(max-width: 768px) 50vw, 33vw"
                                className="object-cover"
                                alt="Detail 1"
                            />
                        </div>
                        <div className="aspect-square relative overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                            <Image
                                src="https://images.unsplash.com/photo-1754660000137-e083fc364565?q=80&w=2071"
                                fill
                                sizes="(max-width: 768px) 50vw, 33vw"
                                className="object-cover"
                                alt="Detail 2"
                            />
                        </div>
                    </div>
                </div>

                <div className="bg-dark text-stone p-12 h-max sticky top-32 shadow-2xl">
                    <h3 className="font-display text-xs uppercase tracking-widest mb-6 opacity-40">Outcome</h3>
                    <p className="text-xl font-light mb-12">{project.outcome}</p>
                    <div className="h-px w-full bg-white/10 mb-8"></div>
                    <Link href="/contact" className="font-display text-[10px] uppercase tracking-widest bg-strip-moss bg-moss text-white p-6 block text-center hover:bg-white hover:text-black transition-all font-bold">
                        Start a project like this
                    </Link>
                </div>
            </section>

            <section className="py-32 px-6 md:px-20 border-t border-black/10">
                <h2 className="font-display text-2xl mb-12 font-bold uppercase">Related Work</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {PROJECTS.filter(p => p.id !== project.id).map(p => (
                        <Link key={p.id} href={`/projects/${p.id}`} className="group">
                            <div className="aspect-video relative overflow-hidden mb-4 shadow-lg">
                                <Image
                                    src={p.imageUrl}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                                    alt={p.title}
                                />
                            </div>
                            <h4 className="font-display text-xs uppercase tracking-widest font-bold group-hover:text-moss transition-colors">{p.title}</h4>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default function ProjectDetail() {
    const params = useParams();
    const id = params?.id as string;
    const project = PROJECTS.find(p => p.id === id);

    if (!project) return <div className="h-screen flex items-center justify-center font-display uppercase tracking-widest">Project not found</div>;

    return <ProjectDetailContent project={project} />;
}
