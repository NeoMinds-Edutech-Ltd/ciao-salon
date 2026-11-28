
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";

import { homeContent } from "@/data/home";
import { ButtonLink } from "@/components/ui/button";

export function HeroSection() {
    const reducedMotion = useReducedMotion();
    const hero = homeContent.hero;

    return (
        <section className="relative min-h-[680px] overflow-hidden bg-background-dark lg:min-h-[760px]">

            {/* Background image */}
            <Image
                src={hero.image}
                alt={hero.imageAlt}
                fill
                priority
                quality={85}
                sizes="100vw"
                className="object-cover object-center"
            />

            {/* Image overlay */}
            <div className="absolute inset-0 bg-black/55" />

            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />

            {/* Content */}
            <div className="page-container relative z-10 flex min-h-[680px] items-center py-24 lg:min-h-[760px]">

                <div className="max-w-3xl text-white">

                    <motion.div
                        initial={reducedMotion ? false : { opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="eyebrow inline-flex items-center gap-3 text-white/75">
                            <span className="h-px w-8 bg-brand-light" />
                            {hero.eyebrow}
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={reducedMotion ? false : { opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.75,
                            delay: reducedMotion ? 0 : 0.1,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="display-heading mt-7 max-w-3xl text-6xl leading-[1.05] text-white sm:text-7xl lg:text-[100px]"
                    >
                        The art of
                        <br />
                        looking <span className="italic text-[#D6A6A9]">sharp.</span>
                    </motion.h1>

                    <motion.p
                        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.7,
                            delay: reducedMotion ? 0 : 0.25,
                        }}
                        className="mt-7 max-w-xl text-sm leading-8 text-white/75 sm:text-base"
                    >
                        {hero.description}
                    </motion.p>

                    <motion.div
                        initial={reducedMotion ? false : { opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.6,
                            delay: reducedMotion ? 0 : 0.35,
                        }}
                        className="mt-9 flex flex-col gap-4 sm:flex-row"
                    >
                        <ButtonLink
                            href="/book"
                            size="lg"
                            icon={<ArrowUpRight size={17} />}
                        >
                            {hero.primaryCta}
                        </ButtonLink>

                        <Link
                            href="/services"
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/35 px-8 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:border-white hover:bg-white hover:!text-foreground"
                        >
                            {hero.secondaryCta}
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={reducedMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{
                            duration: 0.8,
                            delay: reducedMotion ? 0 : 0.55,
                        }}
                        className="mt-14 flex items-center gap-2 text-xs tracking-wide text-white/65"
                    >
                        <MapPin size={15} />
                        Houston, Texas
                    </motion.div>
                </div>
            </div>

            {/* Bottom scroll indicator */}
            <div className="absolute bottom-8 right-[var(--page-gutter)] hidden items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/65 sm:flex">
                Discover Ciao
                <ArrowDown size={15} />
            </div>

            {/* Decorative brand detail */}
            <div className="absolute bottom-0 left-0 h-1 w-1/3 bg-brand" />
        </section>
    );
}
