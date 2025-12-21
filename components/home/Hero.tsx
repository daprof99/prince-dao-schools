"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
    {
        id: 1,
        image: "https://placehold.co/1920x800?text=Happy+Students+Learning",
        title: "Bringing Back the Lost Glory of Primary Education",
        subtitle: "Nurturing the leaders of tomorrow.",
    },
    {
        id: 2,
        image: "https://placehold.co/1920x800?text=First-Class+Pupils",
        title: "Excellence in Academics & Morals",
        subtitle: "Producing first-class pupils fit for the 21st century.",
    },
    {
        id: 3,
        image: "https://placehold.co/1920x800?text=State+of+the+Art+Facilities",
        title: "A Conducive Learning Environment",
        subtitle: "Where learning comes alive.",
    },
];

export function Hero() {
    const [current, setCurrent] = React.useState(0);

    const nextSlide = () => {
        setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    };

    React.useEffect(() => {
        const timer = setInterval(nextSlide, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative h-[600px] w-full overflow-hidden bg-gray-900 text-white">
            <AnimatePresence mode="wait">
                <motion.div
                    key={current}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0"
                >
                    <div className="relative h-full w-full">
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/50 z-10" />

                        {/* Image (Unoptimized for external placeholder) */}
                        <img
                            src={slides[current].image}
                            alt={slides[current].title}
                            className="h-full w-full object-cover"
                        />

                        {/* Content */}
                        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
                            <motion.h1
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="mb-4 font-serif text-4xl font-bold md:text-6xl max-w-4xl"
                            >
                                {slides[current].title}
                            </motion.h1>
                            <motion.p
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.4 }}
                                className="mb-8 text-lg font-medium md:text-2xl text-white/90"
                            >
                                {slides[current].subtitle}
                            </motion.p>
                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.6 }}
                                className="flex gap-4"
                            >
                                <Button size="lg" variant="secondary" asChild>
                                    <Link href="/admissions">Apply Now</Link>
                                </Button>
                                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary" asChild>
                                    <Link href="/about">Learn More</Link>
                                </Button>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 z-30 -translate-y-1/2 rounded-full bg-white/10 p-2 hover:bg-white/20 transition-colors"
                aria-label="Previous slide"
            >
                <ChevronLeft className="h-8 w-8 text-white" />
            </button>
            <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 z-30 -translate-y-1/2 rounded-full bg-white/10 p-2 hover:bg-white/20 transition-colors"
                aria-label="Next slide"
            >
                <ChevronRight className="h-8 w-8 text-white" />
            </button>
        </section>
    );
}
