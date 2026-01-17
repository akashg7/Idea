"use client";

import { PLANS, SECTION_IDS } from "@/lib/constants";
import { Check, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function Pricing() {
    const scrollToContact = () => {
        document.getElementById(SECTION_IDS.contact)?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section id={SECTION_IDS.pricing} className="py-32 bg-background relative">
            <div className="container px-4 md:px-6 mb-16 text-center">
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Simple, Transparent Pricing</h2>
                <p className="text-xl text-white/50">Choose the best plan for your business growth.</p>
            </div>

            <div className="container px-4 md:px-6 flex flex-col gap-8 max-w-5xl mx-auto">
                {PLANS.map((plan, i) => (
                    <div key={i} className="sticky top-24 md:top-32" style={{ zIndex: i + 1 }}>
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-10%" }}
                            className={cn(
                                "relative rounded-3xl p-8 md:p-10 border transition-all duration-300 overflow-hidden",
                                plan.highlight
                                    ? "bg-white text-black border-transparent shadow-[0_0_50px_rgba(255,255,255,0.2)]"
                                    : "bg-[#0f0f0f] text-white border-white/10 hover:border-white/20"
                            )}
                        >
                            {plan.highlight && (
                                <div className="absolute top-0 right-0 bg-black text-white px-4 py-1 text-xs font-bold uppercase rounded-bl-xl">
                                    Best Value
                                </div>
                            )}

                            <div className="flex flex-col md:flex-row justify-between gap-8">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-2xl font-bold">{plan.name}</h3>
                                        {plan.bestFor && <span className={cn("text-xs font-mono uppercase px-2 py-1 rounded-full", plan.highlight ? "bg-black/10 text-black" : "bg-white/10 text-white/60")}>{plan.bestFor}</span>}
                                    </div>
                                    <p className={cn("text-lg mb-6", plan.highlight ? "text-black/70" : "text-white/50")}>{plan.description}</p>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        {plan.features.map((feature, idx) => (
                                            <div key={idx} className="flex items-center gap-2">
                                                <span className={cn("flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center", plan.highlight ? "bg-black text-white" : "bg-white/20 text-white")}>
                                                    <Check size={12} strokeWidth={3} />
                                                </span>
                                                <span className="text-sm font-medium">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex flex-col justify-end items-start md:items-end min-w-[200px]">
                                    {/* Price? "Custom" per prompt */}
                                    <div className="mb-6">
                                        <span className="text-3xl font-bold">{plan.price}</span>
                                    </div>
                                    <button
                                        onClick={scrollToContact}
                                        className={cn(
                                            "flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-transform active:scale-95",
                                            plan.highlight
                                                ? "bg-black text-white hover:bg-black/80"
                                                : "bg-white text-black hover:bg-white/90"
                                        )}
                                    >
                                        Get Started <ArrowRight size={18} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                ))}
            </div>
        </section>
    )
}
