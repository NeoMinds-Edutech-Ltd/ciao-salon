import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowLeft,
    ArrowRight,
    Check,
    Clock3,
    Scissors,
} from "lucide-react";

import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { ButtonLink } from "@/components/ui/button";
import { getPublicServiceBySlug } from "@/lib/booking/service";
import { Suspense } from "react";
import { ServiceDetailSkeleton } from "@/components/skeletons/page-skeletons";

type PageProps = {
    searchParams: Promise<{
        service?: string;
    }>;
};

export const instant = false;

export async function generateMetadata({
    searchParams,
}: PageProps): Promise<Metadata> {
    const { service: slug } = await searchParams;

    if (!slug) {
        return { title: "Book an Appointment | Ciao Salon" };
    }

    const service = await getPublicServiceBySlug(slug);

    return {
        title: service
            ? `${service.name} | Book at Ciao Salon`
            : "Service Not Found | Ciao Salon",
        description: service?.description ?? "Book your next appointment at Ciao Salon.",
    };
}

export default function BookServicePage({
    searchParams,
}: {
    searchParams: Promise<{ service?: string }>;
}) {
    return (
        <Suspense fallback={<ServiceDetailSkeleton />}>
            <BookServiceContent searchParams={searchParams} />
        </Suspense>
    );
}

async function BookServiceContent({
    searchParams,
}: PageProps) {
    const { service: slug } = await searchParams;

    if (!slug) {
        redirect("/services");
    }

    const service = await getPublicServiceBySlug(slug);

    if (!service) {
        notFound();
    }

    const formattedPrice = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
    }).format(service.price);

    const duration = `${service.durationMinutes} min`;

    return (
        <main className="bg-[#F8F5F0]">
            <section className="pb-20 pt-32 md:pb-28 md:pt-40">
                <Container>
                    <Reveal>
                        <Link
                            href="/services"
                            className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-[#77716B] transition-colors hover:text-[#702C3B]"
                        >
                            <ArrowLeft size={16} />
                            Back to services
                        </Link>
                    </Reveal>

                    <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
                        <Reveal>
                            <div className="relative aspect-[4/3] overflow-hidden bg-[#F0EBE3]">
                                {service.image ? (
                                    <Image
                                        src={service.image}
                                        alt={service.name}
                                        fill
                                        priority
                                        sizes="(max-width: 1024px) 100vw, 50vw"
                                        quality={75}
                                        className="object-cover"
                                    />
                                ) : (
                                    <div className="flex h-full items-center justify-center">
                                        <Scissors
                                            size={56}
                                            strokeWidth={1}
                                            className="text-[#A49D95]"
                                        />
                                    </div>
                                )}
                            </div>
                        </Reveal>

                        <Reveal delay={0.1}>
                            <div className="max-w-xl">
                                <span className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#702C3B]">
                                    <span className="h-px w-7 bg-[#702C3B]" />
                                    {service.category.name}
                                </span>

                                <h1 className="font-[var(--font-playfair)] text-4xl leading-tight text-[#252220] md:text-5xl lg:text-6xl">
                                    {service.name}
                                </h1>

                                <p className="mt-6 text-base leading-8 text-[#77716B] md:text-lg">
                                    {service.description}
                                </p>

                                <div className="mt-9 flex flex-wrap items-center gap-8 border-y border-[#E7E0D7] py-6">
                                    <div>
                                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#A49D95]">
                                            Price
                                        </p>
                                        <p className="mt-2 text-2xl font-semibold text-[#252220]">
                                            {formattedPrice}
                                        </p>
                                    </div>

                                    <div className="h-10 w-px bg-[#E7E0D7]" />

                                    <div>
                                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#A49D95]">
                                            Duration
                                        </p>
                                        <p className="mt-2 flex items-center gap-2 text-lg font-semibold text-[#252220]">
                                            <Clock3 size={17} className="text-[#702C3B]" />
                                            {duration}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-8 space-y-4">
                                    <ButtonLink
                                        href={`/book/appointment?service=${encodeURIComponent(service.slug)}`}
                                        variant="primary"
                                        size="lg"
                                        className="w-full justify-center sm:w-auto"
                                    >
                                        Start booking
                                        <ArrowRight size={17} />
                                    </ButtonLink>

                                    <p className="flex items-center gap-2 text-xs text-[#77716B]">
                                        <Check size={14} className="text-[#702C3B]" />
                                        Select your preferred barber and appointment time next.
                                    </p>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </Container>
            </section>
        </main>
    );
}