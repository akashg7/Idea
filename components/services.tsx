"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion, MotionValue } from "framer-motion";
import { SERVICES, SECTION_IDS } from "@/lib/constants";
import { Globe, Layers, LayoutDashboard, Smartphone, Bot } from "lucide-react";

// Icon map
const iconMap = {
    Globe,
    Layers,
    LayoutDashboard,
    Smartphone,
    Bot
};

export function Services() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    return (
        <section id={SECTION_IDS.services} ref={containerRef} className="relative bg-background py-24">
            <div className="container px-4 md:px-6 mb-24">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Our Services</h2>
                <p className="text-xl text-white/60 max-w-2xl">
                    Everything you need to build, scale, and automate your digital presence.
                </p>
            </div>

            <div className="container px-4 md:px-6 relative min-h-[150vh] pb-48">
                {/* We use a large min-height to allow scrolling through cards? 
            Actually, stacked cards usually need sticky context per card or a container that is very tall.
            Let's make the container tall and sticky cards inside.
        */}
                {SERVICES.map((service, i) => {
                    const range = [i * 0.25, 1]; // Approximate range or just stickiness
                    // Simpler stack: standard sticky CSS often works best for stacked cards!
                    // But user asked for "Animations: Framer Motion + CSS scroll effects".
                    // "Stacked cards scroll effect" usually means `position: sticky; top: ...`
                    // Let's use CSS sticky, it's smoother and less JS heavy, with Framer for entry animations.
                    return (
                        <Card key={i} service={service} index={i} total={SERVICES.length} />
                    )
                })}
            </div>
        </section>
    )
}

function Card({ service, index, total }: { service: any, index: number, total: number }) {
    const Icon = iconMap[service.icon as keyof typeof iconMap] || Globe;

    return (
        <div
            className="sticky top-24 md:top-32 w-full mb-8"
            style={{ zIndex: index + 1 }}
        >
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className="bg-[#111] border border-white/10 rounded-3xl p-8 md:p-12 h-[400px] md:h-[500px] flex flex-col justify-between shadow-2xl backdrop-blur-3xl overflow-hidden relative"
            >
                {/* Background detail */}
                <div className="absolute top-0 right-0 p-32 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                <div className="relative z-10">
                    <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6 text-white text-3xl">
                        <Icon size={32} />
                    </div>
                    <h3 className="text-3xl md:text-5xl font-semibold text-white mb-4 tracking-tight">
                        {service.title}
                    </h3>
                    <p className="text-xl md:text-2xl text-white/50 max-w-lg">
                        {service.description}
                    </p>
                </div>

                <div className="relative z-10 text-white/20 text-9xl font-bold absolute bottom-[-20px] right-[-20px] select-none opacity-20">
                    0{index + 1}
                </div>
            </motion.div>
        </div>
    )
}
