"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SECTION_IDS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { fadeUp } from "@/lib/motion-config";

export function Hero() {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const shouldReduceMotion = useReducedMotion();

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    const scrollToNext = () => {
        document.getElementById(SECTION_IDS.services)?.scrollIntoView({ behavior: "smooth" });
    };

    const scrollToPricing = () => {
        document.getElementById(SECTION_IDS.pricing)?.scrollIntoView({ behavior: "smooth" });
    }

    return (
        <section ref={ref} id={SECTION_IDS.hero} className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-background text-white">
            {/* Background with Parallax */}
            <motion.div
                style={{ y: shouldReduceMotion ? 0 : y, opacity }}
                className="absolute inset-0 z-0"
            >
                <Image
                    src="/hero-bg.png"
                    alt="Abstract Digital Background"
                    fill
                    priority
                    className="object-cover opacity-50"
                    quality={90}
                    sizes="100vw"
                />
                {/* Gradients for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
                <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/40 to-background" />
            </motion.div>

            {/* Content */}
            <div className="relative z-10 container px-4 md:px-6 text-center max-w-5xl mx-auto flex flex-col items-center">
                <motion.div
                    initial="initial"
                    animate="animate"
                    variants={fadeUp}
                    className="space-y-8"
                >
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
                        We Build Digital Products <br /> That Move Businesses Forward
                    </h1>

                    <p className="text-lg md:text-2xl text-white/60 max-w-3xl mx-auto font-light leading-relaxed">
                        Web, mobile, backend, and automation solutions — crafted for clarity, scale, and growth.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
                        <button
                            onClick={scrollToNext}
                            className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors duration-300 text-lg"
                        >
                            See What We Do
                        </button>
                        <button
                            onClick={scrollToPricing}
                            className="px-8 py-4 bg-white/10 text-white font-medium rounded-full hover:bg-white/20 backdrop-blur-sm transition-colors duration-300 text-lg border border-white/10"
                        >
                            View Pricing
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                style={{ opacity }}
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-10 z-10 text-white/40 cursor-pointer hover:text-white transition-colors"
                onClick={scrollToNext}
            >
                <ChevronDown size={32} />
            </motion.div>
        </section>
    )
}
