import type { Metadata } from "next";
import Link from "next/link";
import {
    ArrowDown,
    ArrowUpRight,
    AlertCircle,
} from "lucide-react";

import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { ServiceExplorer } from "@/components/services/service-explorer";
import { getServiceCatalog } from "@/lib/services/service-data";
import { Suspense } from "react";
import { ServicesPageSkeleton } from "@/components/skeletons/page-skeletons";

export const metadata: Metadata = {
    title: "Our Services | Ciao Salon",
    description:
        "Explore Ciao Salon's haircut, beard grooming, hair treatment, and premium grooming services in Houston, Texas.",
};

export const instant = false;

export default function ServicesPage() {
    return (
        <Suspense fallback={<ServicesPageSkeleton />}>
            <ServicesContent />
        </Suspense>
    );
}


async function ServicesContent() {
    const catalog = await getServiceCatalog();

    return (
        <main className="bg-[#F8F5F0]">
            {/* Page introduction */}
            <section className="border-b border-[#E7E0D7] pb-14 pt-20 sm:pb-16 sm:pt-28 lg:pt-32">
                <Container>
                    <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
                        <div>
                            <Reveal>
                                <p className="eyebrow mb-5">
                                    THE CIAO SERVICE MENU
                                </p>
                            </Reveal>

                            <Reveal delay={0.08}>
                                <h1 className="max-w-3xl font-[var(--font-playfair)] text-5xl leading-[1.08] tracking-tight text-[#252220] sm:text-6xl lg:text-7xl">
                                    Good grooming,
                                    <br />
                                    <span className="italic text-[#702C3B]">
                                        done properly.
                                    </span>
                                </h1>
                            </Reveal>
                        </div>

                        <Reveal direction="up" delay={0.15}>
                            <div className="max-w-lg lg:ml-auto">
                                <p className="text-sm leading-8 text-[#77716B] sm:text-base">
                                    Every detail matters. Explore our range
                                    ofo barbering and grooming services, from
                                    precision haircuts to complete grooming
                                    experiences. Find the service that suits
                                    your style.
                                </p>

                                <Link
                                    href="#service-list"
                                    className="group mt-7 inline-flex items-center gap-3 text-sm font-semibold text-[#702C3B] transition-colors hover:text-[#51202C]"
                                >
                                    Explore our services
                                    <ArrowDown
                                        size={16}
                                        className="transition-transform duration-300 group-hover:translate-y-1"
                                    />
                                </Link>
                            </div>
                        </Reveal>
                    </div>
                </Container>
            </section>

            {/* Service listing */}
            <section className="section-spacing">
                <Container>
                    <div className="mb-10 flex flex-col gap-4 border-b border-[#E7E0D7] pb-7 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="eyebrow mb-3">
                                FIND YOUR SERVICE
                            </p>

                            <h2 className="font-[var(--font-playfair)] text-3xl text-[#252220] sm:text-4xl">
                                Our service menu
                            </h2>
                        </div>

                        <p className="max-w-sm text-sm leading-6 text-[#77716B]">
                            Browse by category to find the right treatment
                            for your next visit.
                        </p>
                    </div>

                    {/* API fallback notice */}
                    {catalog.warning && (
                        <div
                            role="status"
                            className="mb-7 flex items-start gap-3 border border-[#E7E0D7] bg-white px-4 py-4 text-sm text-[#77716B]"
                        >
                            <AlertCircle
                                size={18}
                                className="mt-0.5 shrink-0 text-[#702C3B]"
                            />

                            <p>{catalog.warning}</p>
                        </div>
                    )}

                    <ServiceExplorer
                        services={catalog.services}
                        categories={catalog.categories}
                    />

                    {catalog.services.length === 0 && (
                        <p className="mt-6 text-center text-xs text-[#77716B]">
                            Our service menu is being updated. Please contact
                            us for assistance.
                        </p>
                    )}
                </Container>
            </section>

            {/* Closing booking prompt */}
            <section className="border-t border-[#E7E0D7] bg-[#F0EBE3] py-16 sm:py-20">
                <Container>
                    <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
                        <div className="max-w-2xl">
                            <SectionHeading
                                eyebrow="READY FOR YOUR NEXT VISIT?"
                                title="A sharper look starts with the right service."
                                description="Choose the service that works for you and take the next step towards your Ciao grooming experience."
                                align="left"
                            />
                        </div>

                        <Reveal direction="up">
                            <Link
                                href="/book"
                                className="group inline-flex min-h-14 shrink-0 items-center justify-center gap-3 bg-[#702C3B] px-7 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#51202C] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#702C3B] focus-visible:ring-offset-2"
                            >
                                Book an appointment
                                <ArrowUpRight
                                    size={17}
                                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                />
                            </Link>
                        </Reveal>
                    </div>
                </Container>
            </section>
        </main>
    );
}


// import type { Metadata } from "next";
// import Link from "next/link";
// import { ArrowDown, ArrowUpRight } from "lucide-react";

// import { Container } from "@/components/shared/container";
// import { Reveal } from "@/components/shared/reveal";
// import { SectionHeading } from "@/components/shared/section-heading";
// import { ServiceExplorer } from "@/components/services/service-explorer";
// import { services, serviceCategories, } from "@/data/services";
// export const metadata: Metadata = {
//     title: "Our Services | Ciao Salon",
//     description:
//         "Explore Ciao Salon's haircut, beard grooming, hair treatment, and premium grooming services in Houston, Texas.",
// };

// export default function ServicesPage() {
//     return (
//         <main className="bg-[#F8F5F0]">
//             {/* Page introduction */}
//             <section className="border-b border-[#E7E0D7] pb-14 pt-20 sm:pb-16 sm:pt-28 lg:pt-32">
//                 <Container>
//                     <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
//                         <div>
//                             <Reveal>
//                                 <p className="eyebrow mb-5">
//                                     THE CIAO SERVICE MENU
//                                 </p>
//                             </Reveal>

//                             <Reveal delay={0.08}>
//                                 <h1 className="max-w-3xl font-[var(--font-playfair)] text-5xl leading-[1.08] tracking-tight text-[#252220] sm:text-6xl lg:text-7xl">
//                                     Good grooming,
//                                     <br />
//                                     <span className="italic text-[#702C3B]">
//                                         done properly.
//                                     </span>
//                                 </h1>
//                             </Reveal>
//                         </div>

//                         <Reveal direction="up" delay={0.15}>
//                             <div className="max-w-lg lg:ml-auto">
//                                 <p className="text-sm leading-8 text-[#77716B] sm:text-base">
//                                     Every detail matters. Explore our range of barbering
//                                     and grooming services, from precision haircuts to
//                                     complete grooming experiences. Find the service that
//                                     suits your style.
//                                 </p>

//                                 <Link
//                                     href="#service-list"
//                                     className="group mt-7 inline-flex items-center gap-3 text-sm font-semibold text-[#702C3B] transition-colors hover:text-[#51202C]"
//                                 >
//                                     Explore our services
//                                     <ArrowDown
//                                         size={16}
//                                         className="transition-transform duration-300 group-hover:translate-y-1"
//                                     />
//                                 </Link>
//                             </div>
//                         </Reveal>
//                     </div>
//                 </Container>
//             </section>

//             {/* Service listing */}
//             <section className="section-spacing">
//                 <Container>
//                     <div className="mb-10 flex flex-col gap-4 border-b border-[#E7E0D7] pb-7 sm:flex-row sm:items-end sm:justify-between">
//                         <div>
//                             <p className="eyebrow mb-3">FIND YOUR SERVICE</p>
//                             <h2 className="font-[var(--font-playfair)] text-3xl text-[#252220] sm:text-4xl">
//                                 Our service menu
//                             </h2>
//                         </div>

//                         <p className="max-w-sm text-sm leading-6 text-[#77716B]">
//                             Browse by category to find the right treatment for
//                             your next visit.
//                         </p>
//                     </div>

//                     <ServiceExplorer
//                         services={services}
//                         categories={serviceCategories}
//                     />
//                 </Container>
//             </section>

//             {/* Closing booking prompt */}
//             <section className="border-t border-[#E7E0D7] bg-[#F0EBE3] py-16 sm:py-20">
//                 <Container>
//                     <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
//                         <div className="max-w-2xl">
//                             <SectionHeading
//                                 eyebrow="READY FOR YOUR NEXT VISIT?"
//                                 title="A sharper look starts with the right service."
//                                 description="Choose the service that works for you and take the next step towards your Ciao grooming experience."
//                                 align="left"
//                             />
//                         </div>

//                         <Reveal direction="up">
//                             <Link
//                                 href="/book"
//                                 className="group inline-flex min-h-14 shrink-0 items-center justify-center gap-3 bg-[#702C3B] px-7 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#51202C] active:scale-[0.98]"
//                             >
//                                 Book an appointment
//                                 <ArrowUpRight
//                                     size={17}
//                                     className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
//                                 />
//                             </Link>
//                         </Reveal>
//                     </div>
//                 </Container>
//             </section>
//         </main>
//     );
// }