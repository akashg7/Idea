import { SECTION_IDS } from "@/lib/constants";
import { Zap, ShieldCheck, Search, Users, DollarSign, Clock, HeartHandshake } from "lucide-react";

const REASONS = [
    { icon: Zap, title: "Premium UI & UX", desc: "Pixel-perfect designs." },
    { icon: ShieldCheck, title: "Clean Code", desc: "Scalable, maintainable systems." },
    { icon: Search, title: "SEO-Ready", desc: "Built for visibility." },
    { icon: Users, title: "One-Point Contact", desc: "Direct communication." },
    { icon: DollarSign, title: "Transparent Pricing", desc: "No hidden costs." },
    { icon: Clock, title: "Fast Delivery", desc: "Respecting your deadlines." },
    { icon: HeartHandshake, title: "Free 1-Month Support", desc: "We got your back." }
];

export function WhyUs() {
    return (
        <section id={SECTION_IDS.whyUs} className="py-32 bg-background border-t border-white/5">
            <div className="container px-4 md:px-6">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-16 text-center">Why Businesses Choose Us</h2>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {REASONS.map((reason, i) => (
                        <div key={i} className="p-6 border border-white/5 rounded-2xl bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
                            <reason.icon className="text-white mb-4" size={32} />
                            <h3 className="text-xl font-bold text-white mb-2">{reason.title}</h3>
                            <p className="text-sm text-white/50">{reason.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
