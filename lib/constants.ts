export const SECTION_IDS = {
    hero: "hero",
    services: "services",
    work: "work",
    pricing: "pricing",
    whyUs: "why-us",
    contact: "contact",
} as const;

export const PLANS = [
    {
        name: "Starter",
        price: "Custom",
        description: "Perfect for small businesses starting their digital journey.",
        bestFor: "Small Businesses",
        features: [
            "Premium UI Design",
            "Mobile Responsive",
            "SEO Setup",
            "WhatsApp Integration",
            "1 Month Free Support",
        ],
    },
    {
        name: "Growth",
        price: "Custom",
        description: "For businesses ready to scale with dynamic systems.",
        bestFor: "Growing Startups",
        highlight: true,
        features: [
            "Everything in Starter",
            "Frontend + Backend",
            "Database Integration",
            "Authentication System",
            "Advanced SEO",
            "1 Month Free Support",
        ],
    },
    {
        name: "Business",
        price: "Custom",
        description: "Complete operational control with admin panels.",
        bestFor: "Established Companies",
        features: [
            "Everything in Growth",
            "Admin Dashboard",
            "User Management",
            "CMS Implementation",
            "Analytics Integration",
            "1 Month Free Support",
        ],
    },
    {
        name: "Scale",
        price: "Custom",
        description: "Full ecosystem with mobile apps and scalable backend.",
        bestFor: "Enterprise",
        features: [
            "Everything in Business",
            "Mobile Apps (iOS & Android)",
            "Advanced Backend Scaling",
            "Push Notifications",
            "Dedicated Infrastructure",
            "1 Month Free Support",
        ],
    },
    {
        name: "Automation",
        price: "Custom",
        description: "AI-driven efficiency for modern workflows.",
        bestFor: "Tech-Forward Teams",
        features: [
            "Everything in Scale",
            "AI Chatbot Integration",
            "Automated Workflows",
            "Lead Capture AI",
            "Smart Dashboard",
            "1 Month Free Support",
        ],
    },
];

export const SERVICES = [
    {
        title: "Websites",
        description: "Fast, premium, and SEO-ready websites that convert.",
        icon: "Globe",
    },
    {
        title: "Full-Stack Systems",
        description: "Robust frontend and backend solutions for complex needs.",
        icon: "Layers",
    },
    {
        title: "Dashboards",
        description: "Intuitive admin panels to manage your business data.",
        icon: "LayoutDashboard",
    },
    {
        title: "Mobile Apps",
        description: "Native-feel mobile experiences for iOS and Android.",
        icon: "Smartphone",
    },
    {
        title: "AI Automation",
        description: "Smart systems that save time and automate queries.",
        icon: "Bot",
    },
];
