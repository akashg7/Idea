"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function SmoothScroll() {
    useEffect(() => {
        // Basic mobile check - if width < 768, maybe we want native scroll?
        // But Lenis is quite performant. The user said "Disabled on mobile if FPS drops".
        // A safe bet is to let Lenis handle it but ensure `smoothTouch` is false (default) 
        // so mobile uses native momentum scrolling, which is always 60fps+ on iOS.

        // Check if we are on client (useEffect does this)

        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // standard easeOutExpo
            orientation: "vertical", // v1 uses orientation
            gestureOrientation: "vertical",
            smoothWheel: true,
            // smoothTouch: false, // Default is false, which means native scroll on touch devices (good for perf)
            touchMultiplier: 2,
        });

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
        };
    }, []);

    return null;
}
