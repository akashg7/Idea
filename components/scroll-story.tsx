"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion, MotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

const frames = [
    "Most businesses struggle to go digital properly.",
    "They need more than just a website.",
    "They need systems that work, scale, and convert.",
    "That’s what we build.",
];

export function ScrollStory() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    return (
        <section ref={containerRef} className="relative h-[400vh] bg-background">
            <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
                <div className="relative w-full text-center px-4">
                    {frames.map((text, index) => {
                        return (
                            <Frame
                                key={index}
                                text={text}
                                index={index}
                                total={frames.length}
                                progress={scrollYProgress}
                            />
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

function Frame({ text, index, total, progress }: { text: string, index: number, total: number, progress: MotionValue<number> }) {
    // Calculation:
    // Each frame takes up 1/total of the scroll space.
    const step = 1 / total;
    const start = index * step;
    const end = start + step;

    // Opacity: fade in then fade out
    // [start, start + 20%, end - 20%, end]
    // But we want overlap? Apple style usually crossfades.
    // Let's do simple enter/stay/exit

    const opacity = useTransform(progress,
        [start, start + step * 0.2, end - step * 0.2, end],
        [0, 1, 1, 0]
    );

    const scale = useTransform(progress,
        [start, end],
        [0.9, 1.1]
    );

    const blur = useTransform(progress,
        [start, start + step * 0.2, end - step * 0.2, end],
        [10, 0, 0, 10]
    );

    return (
        <motion.div
            style={{ opacity, scale, filter: useTransform(blur, (v) => `blur(${v}px)`) }}
            className={cn(
                "absolute top-1/2 left-0 right-0 -translate-y-1/2", // Centered absolute
                "flex justify-center items-center"
            )}
        >
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-white max-w-4xl leading-tight">
                {text}
            </h2>
        </motion.div>
    )
}
