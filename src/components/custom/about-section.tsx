
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ProfileCard } from "./profile-card";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { AnimatedStat } from "./animated-stat";

const skills = [
    "UI/UX Design", "Figma", "Full-Stack Web", "React & Next.js",
    "Flutter", "Android Studio", "Dart", "Tailwind CSS",
    "REST APIs", "Mobile App Dev"
];

const stats = [
    {
        value: 15,
        suffix: "+",
        label: "UI Designs",
    },
    {
        value: 500,
        suffix: "+",
        label: "Hours of Coding",
    },
    {
        value: 99,
        suffix: "+",
        label: "Cups of Coffee",
    }
];

export function AboutSection() {
    const ref = useRef<HTMLDivElement>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    observer.disconnect();
                }
            },
            {
                threshold: 0.1,
            }
        );

        const currentRef = ref.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, []);

    return (
        <section id="about" ref={ref} className={cn("container mx-auto px-4 transition-all duration-1000 ease-out", inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 max-w-7xl mx-auto items-start">
                <div className="lg:col-span-1">
                    <ProfileCard />
                </div>
                <div className="lg:col-span-2 space-y-8 bg-white/10 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 md:p-8 shadow-lg">
                    <div>
                        <h2 className="text-3xl font-bold mb-4">About Me</h2>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                          I&apos;m Jayavignesh, a designer &amp; developer crafting seamless digital products. I specialize in intuitive UI/UX design in Figma, scalable full-stack websites with React &amp; Next.js, and smooth Android mobile apps with Flutter.
                        </p>
                    </div>
                    <Separator className="border-dashed" />
                    <div className="flex flex-wrap gap-2 sm:gap-4">
                        {skills.map((skill) => (
                            <Badge key={skill} variant="secondary" className="bg-muted hover:bg-muted/80 text-muted-foreground font-normal px-3 py-1.5 sm:px-4 sm:py-2 text-sm sm:text-base rounded-lg">
                                {skill}
                            </Badge>
                        ))}
                    </div>
                    <Separator className="border-dashed" />
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-8">
                        {stats.map((stat, index) => (
                            <div key={index} className="bg-card/70 p-4 sm:p-6 rounded-lg border border-border/50 text-center">
                                <AnimatedStat stat={stat} />
                            </div>
                        ))}
                    </div>
                    <div className="pt-2 text-right">
                        <Link
                            href="/about"
                            className="inline-flex items-center gap-2 text-primary font-mono text-sm font-bold uppercase tracking-wider hover:underline"
                        >
                            Read Full Story & Capabilities ↗
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
