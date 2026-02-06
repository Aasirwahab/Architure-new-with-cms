'use client';

import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout";

// Lazy load heavy animation components - they won't block initial render
const SmoothScroll = dynamic(
    () => import("@/components/animations/SmoothScroll")
);

const Preloader = dynamic(
    () => import("@/components/animations/Preloader"),
    { ssr: false }
);

// Lazy load footer since it's below the fold
const Footer = dynamic(
    () => import("@/components/layout/Footer"),
    { ssr: false }
);

interface ClientLayoutProps {
    children: React.ReactNode;
}

export default function ClientLayout({ children }: ClientLayoutProps) {
    return (
        <>
            {/* Preloader loads after hydration - won't block FCP */}
            <Preloader />

            {/* SmoothScroll wraps content but loads Lenis after hydration */}
            <SmoothScroll>
                <Navbar />
                <div
                    className="relative z-10 bg-stone shadow-[0_50px_100px_rgba(0,0,0,0.3)]"
                    data-main-content
                >
                    <main>{children}</main>
                </div>
                <Footer />
            </SmoothScroll>
        </>
    );
}
