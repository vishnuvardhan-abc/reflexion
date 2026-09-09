import { useEffect, useRef, useState } from "react";
import statsImage from "@/assets/stats-glass.png";

const stats = [
    {
        value: 19,
        suffix: "+",
        label: "YEARS OF EXPERIENCE",
    },
    {
        value: 1700,
        suffix: "+",
        label: "PROJECTS COMPLETED",
    },
    {
        value: 700,
        suffix: "+",
        label: "RESIDENTIAL PROJECTS",
    },
    {
        value: 1000,
        suffix: "+",
        label: "COMMERCIAL PROJECTS",
    },
];

function AnimatedNumber({
    value,
    suffix,
    start,
}: {
    value: number;
    suffix: string;
    start: boolean;
}) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!start) return;

        let animationFrame: number;
        const duration = 1400;
        const startTime = performance.now();

        const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Smooth ease-out animation
            const easedProgress = 1 - Math.pow(1 - progress, 3);

            setCount(Math.floor(easedProgress * value));

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
            } else {
                setCount(value);
            }
        };

        animationFrame = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animationFrame);
    }, [start, value]);

    return (
        <>
            {count.toLocaleString()}
            {suffix}
        </>
    );
}

export default function StatsSection() {
    const sectionRef = useRef<HTMLElement | null>(null);
    const [hasStarted, setHasStarted] = useState(false);

    useEffect(() => {
        const section = sectionRef.current;

        if (!section) return;

        const observer = new IntersectionObserver(
            (entries: IntersectionObserverEntry[]) => {
                const entry = entries[0];

                if (entry?.isIntersecting) {
                    setHasStarted(true);
                    observer.disconnect();
                }
            },
            {
                threshold: 0.25,
            },
        );

        observer.observe(section);

        return () => {
            observer.disconnect();
        };
    }, []);
    
    return (
        <section
            ref={sectionRef}
            className="relative w-full overflow-hidden"
        >
            {/* Background image */}
            <img
                src={statsImage}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/45" />

            {/* Content */}
            <div className="relative container-page py-20 md:py-24 lg:py-28">
                <div className="grid grid-cols-2 gap-y-12 md:grid-cols-4 md:gap-8">
                    {stats.map((stat) => (
                        <div
                            key={stat.label}
                            className="text-center"
                        >
                            <div className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                                <AnimatedNumber
                                    value={stat.value}
                                    suffix={stat.suffix}
                                    start={hasStarted}
                                />
                            </div>

                            <div className="mx-auto mt-3 h-px w-10 bg-white/40" />

                            <p className="mt-3 text-xs font-medium tracking-[0.2em] text-white/90 sm:text-sm">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}