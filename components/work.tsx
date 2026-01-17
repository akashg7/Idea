"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { SECTION_IDS } from "@/lib/constants";

const PROJECTS = [
    {
        title: "FinTech Dashboard",
        category: "Web App",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
        description: "Real-time analytics for a global finance firm."
    },
    {
        title: "E-Commerce Scale",
        category: "Full Stack",
        image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?q=80&w=2564&auto=format&fit=crop",
        description: "High-performance headless commerce solution."
    },
    {
        title: "AI Medical Assistant",
        category: "AI & Mobile",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2670&auto=format&fit=crop",
        description: "Voice-activated medical records system."
    }
];

export function Work() {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["1%", "-65%"]);

    return (
        <section id={SECTION_IDS.work} ref={targetRef} className="relative h-[300vh] bg-background text-white">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">
                <div className="absolute top-12 left-4 md:left-12 z-10 p-4">
                    <h2 className="text-4xl md:text-6xl font-bold">Selected Work</h2>
                </div>

                <motion.div style={{ x }} className="flex gap-12 pl-4 md:pl-12 pr-[50vw]">
                    {PROJECTS.map((project, i) => (
                        <div key={i} className="relative h-[60vh] w-[80vw] md:w-[60vh] flex-shrink-0 group cursor-pointer">
                            <div className="absolute inset-0 rounded-3xl overflow-hidden bg-gray-900">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                            </div>

                            <div className="absolute bottom-8 left-8 z-20">
                                <p className="text-sm font-medium uppercase tracking-wider text-white/70 mb-2">{project.category}</p>
                                <h3 className="text-3xl font-bold">{project.title}</h3>
                                <p className="text-white/60 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">{project.description}</p>
                            </div>
                        </div>
                    ))}
                    {/* Spacer for end */}
                    <div className="h-[60vh] w-[20vw] flex items-center justify-center text-white/30">
                        <span>View All Projects</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
