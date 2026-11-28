
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

import { homeContent } from "@/data/home";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";

export function AboutSection() {
    const content = homeContent.about;

    return (
        <section className="section-spacing overflow-hidden">
            <Container>
                <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">

                    {/* Image composition */}
                    <Reveal className="relative">
                        <div className="relative aspect-[4/4.5] overflow-hidden sm:aspect-[5/4.5]">
                            <Image
                                src={content.image}
                                alt={content.imageAlt}
                                fill
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                quality={85}
                                className="object-cover"
                            />
                        </div>

                        <div className="absolute -bottom-5 right-0 bg-brand px-6 py-5 text-white sm:-right-5 sm:px-8 sm:py-7">
                            <p className="font-display text-3xl italic">
                                Ciao.
                            </p>

                            <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/75">
                                The art of grooming
                            </p>
                        </div>
                    </Reveal>

                    {/* Content */}
                    <Reveal direction="up" className="lg:py-8">

                        <span className="eyebrow text-brand">
                            {content.eyebrow}
                        </span>

                        <h2 className="display-heading mt-6 text-4xl sm:text-5xl lg:text-6xl">
                            {content.title}
                        </h2>

                        <p className="mt-7 text-sm leading-8 text-muted sm:text-base">
                            {content.description}
                        </p>

                        <div className="mt-9 space-y-5">
                            {content.highlights.map((highlight) => (
                                <div
                                    key={highlight}
                                    className="flex items-center gap-4"
                                >
                                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-background-soft text-brand">
                                        <Check size={15} />
                                    </span>

                                    <span className="text-sm font-semibold text-foreground">
                                        {highlight}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <Link
                            href="/about"
                            className="group mt-10 inline-flex items-center gap-3 rounded-full bg-background-dark px-7 py-4 text-sm font-semibold !text-white transition-colors duration-300 hover:bg-brand"
                        >
                            More About Ciao

                            <ArrowUpRight
                                size={17}
                                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                        </Link>

                    </Reveal>

                </div>
            </Container>
        </section>
    );
}
