
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { homeContent } from "@/data/home";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Stagger, StaggerItem } from "@/components/shared/stagger";

export function BarbersSection() {
    const barbers = homeContent.barbers;

    return (
        <section className="section-spacing bg-background-soft">
            <Container>

                <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">

                    <SectionHeading
                        eyebrow="THE PEOPLE BEHIND THE CRAFT"
                        title="Meet the hands behind the detail."
                        description="Great grooming starts with people who care about their craft. Get to know the professionals behind your experience."
                    />

                    <Reveal direction="left">
                        <Link
                            href="/barbers"
                            className="group inline-flex shrink-0 items-center gap-2 border-b border-brand pb-2 text-sm font-bold text-brand"
                        >
                            Meet All Barbers

                            <ArrowUpRight
                                size={16}
                                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                        </Link>
                    </Reveal>

                </div>

                <Stagger className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                    {barbers.map((barber) => (
                        <StaggerItem key={barber.id}>
                            <article className="group">

                                <Link
                                    href="/book"
                                    className="relative block overflow-hidden bg-background"
                                    aria-label={`Book an appointment with ${barber.name}`}
                                >
                                    <div className="relative aspect-[4/4.7] overflow-hidden">
                                        <Image
                                            src={barber.image}
                                            alt={barber.imageAlt}
                                            fill
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                            quality={80}
                                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                                        />

                                        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

                                        <span className="absolute bottom-5 right-5 flex size-11 items-center justify-center rounded-full bg-background text-foreground transition-all duration-300 group-hover:bg-brand group-hover:text-white">
                                            <ArrowUpRight size={19} />
                                        </span>
                                    </div>
                                </Link>

                                <div className="mt-6 flex items-start justify-between gap-4">
                                    <div>
                                        <h3 className="font-display text-2xl">
                                            {barber.name}
                                        </h3>

                                        <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-brand">
                                            {barber.role}
                                        </p>

                                        <p className="mt-2 text-sm text-muted">
                                            {barber.specialty}
                                        </p>
                                    </div>

                                    <span className="mt-1 text-[10px] text-muted-light">
                                        {barber.experience}
                                    </span>
                                </div>

                            </article>
                        </StaggerItem>
                    ))}
                </Stagger>

            </Container>
        </section>
    );
}
