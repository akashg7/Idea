export const motionConfig = {
    transition: {
        type: "spring",
        stiffness: 120,
        damping: 20,
        mass: 0.8,
    },
    reducedMotion: {
        opacity: 0,
        y: 0,
        transition: { duration: 0.5 },
    },
};

export const fadeUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 20 },
    transition: motionConfig.transition,
};

export const staggerContainer = {
    animate: {
        transition: {
            staggerChildren: 0.1,
        },
    },
};
