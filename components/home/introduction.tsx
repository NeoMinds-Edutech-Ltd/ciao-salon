
import { ArrowUpRight } from "lucide-react";

import { homeContent } from "@/data/home";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";

export function IntroductionSection() {
    const content = homeContent.introduction;

    return (
        <section className="section-spacing overflow-hidden">
            <Container>
                <div className="grid gap-12 lg:grid-cols-12 lg:items-center">

                    <Reveal className="lg:col-span-5">
                        <span className="eyebrow text-brand">
                            {content.eyebrow}
                        </span>

                        <h2 className="display-heading mt-5 text-4xl sm:text-5xl lg:text-6xl">
                            {content.title}
                        </h2>
                    </Reveal>

                    <Reveal
                        direction="up"
                        delay={0.12}
                        className="lg:col-span-6 lg:col-start-7"
                    >
                        <p className="text-base leading-8 text-muted sm:text-lg">
                            {content.description}
                        </p>

                        <p className="mt-5 text-sm leading-8 text-muted">
                            {content.secondaryDescription}
                        </p>

                        <div className="mt-8">
                            <a
                                href="/about"
                                className="group inline-flex items-center gap-3 border-b border-brand pb-2 text-sm font-bold text-brand"
                            >
                                Discover Our Story

                                <ArrowUpRight
                                    size={17}
                                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </a>
                        </div>
                    </Reveal>

                </div>

                <div className="mt-16 h-px w-full bg-border" />
            </Container>
        </section>
    );
}
