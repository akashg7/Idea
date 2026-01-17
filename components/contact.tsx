"use client";

import { SECTION_IDS } from "@/lib/constants";
import { motion } from "framer-motion";
import { Send, Phone } from "lucide-react";

export function Contact() {
    return (
        <section id={SECTION_IDS.contact} className="py-32 bg-background relative overflow-hidden">
            <div className="container px-4 md:px-6 relative z-10 grid md:grid-cols-2 gap-16 items-start">
                <div className="space-y-8">
                    <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight">Let’s Build <br /> Something Great.</h2>
                    <p className="text-xl text-white/60 max-w-md">
                        Ready to start your project? Contact us today for a free consultation.
                    </p>

                    <div className="space-y-4 pt-8">
                        <div className="flex items-center gap-4 text-white/80">
                            <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"><Send size={18} /></span>
                            <span>hello@elevyn.studio</span>
                        </div>
                        <div className="flex items-center gap-4 text-white/80">
                            <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"><Phone size={18} /></span>
                            <span>+91 98765 43210</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
                    <form className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-white/70">Name</label>
                            <input type="text" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/40 transition-colors" placeholder="John Doe" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-white/70">Phone</label>
                            <input type="tel" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/40 transition-colors" placeholder="+91 ..." />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-white/70">Email</label>
                            <input type="email" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/40 transition-colors" placeholder="john@company.com" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-white/70">Message</label>
                            <textarea className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white h-32 focus:outline-none focus:border-white/40 transition-colors resize-none" placeholder="Tell us about your project..." />
                        </div>

                        <button type="submit" className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                            Send Enquiry <Send size={18} />
                        </button>

                        <p className="text-center text-xs text-white/30 pt-4">
                            We reply within 24 hours. No spam. No pressure.
                        </p>
                    </form>
                </div>
            </div>

            {/* Footer minimal */}
            <footer className="absolute bottom-0 left-0 right-0 p-8 text-center text-white/20 text-sm">
                © {new Date().getFullYear()} Elevyn Studio. All rights reserved.
            </footer>
        </section>
    )
}
