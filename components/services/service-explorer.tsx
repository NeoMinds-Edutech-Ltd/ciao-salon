"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
    ArrowUpRight,
    Clock3,
    Scissors,
    Sparkles,
} from "lucide-react";

import type {
    Service,
    ServiceCategory,
    ServiceCategoryFilter,
} from "@/data/services";

const currencyFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
});

function formatDuration(minutes: number) {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (hours === 0) {
        return `${minutes} min`;
    }

    if (remainingMinutes === 0) {
        return `${hours} hr`;
    }

    return `${hours} hr ${remainingMinutes} min`;
}

function ServiceCard({ service }: { service: Service }) {
    return (
        <article className="group flex h-full flex-col overflow-hidden border border-[#E7E0D7] bg-white transition-colors duration-300 hover:border-[#702C3B]/40">
            {/* Service image */}
            <div className="relative aspect-[5/3] overflow-hidden bg-[#F0EBE3]">
                {service.image ? (
                    <Image
                        src={service.image}
                        alt={service.imageAlt || service.name}
                        fill
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        quality={80}
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                ) : (
                    <div
                        className="flex h-full items-center justify-center"
                        aria-hidden="true"
                    >
                        <Scissors
                            size={36}
                            strokeWidth={1}
                            className="text-[#702C3B]/40"
                        />
                    </div>
                )}

                {service.featured && (
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 bg-[#702C3B] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-white">
                        <Sparkles size={12} />
                        Signature service
                    </span>
                )}

                <span className="absolute bottom-4 left-4 bg-white/95 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#702C3B]">
                    {service.category.name}
                </span>
            </div>

            {/* Service details */}
            <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                    <h3 className="font-[var(--font-playfair)] text-2xl leading-tight text-[#252220] transition-colors duration-300 group-hover:text-[#702C3B]">
                        {service.name}
                    </h3>

                    <p className="shrink-0 text-lg font-semibold tabular-nums text-[#702C3B]">
                        {currencyFormatter.format(service.price)}
                    </p>
                </div>

                <p className="mt-3 flex-1 text-sm leading-7 text-[#77716B]">
                    {service.description || "Contact us for more information about this service."}
                </p>

                <div className="mt-6 flex items-center gap-2 border-t border-[#E7E0D7] pt-5 text-xs font-medium text-[#77716B]">
                    <Clock3 size={15} strokeWidth={1.6} />
                    <span>{formatDuration(service.durationMinutes)}</span>
                </div>

                <Link
                    href={`/book?service=${encodeURIComponent(service.slug)}`}
                    aria-label={`Book ${service.name}`}
                    className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 border border-[#702C3B] px-5 py-3 text-sm font-semibold text-[#702C3B] transition-colors duration-300 hover:bg-[#702C3B] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#702C3B] focus-visible:ring-offset-2"
                >
                    Book this service
                    <ArrowUpRight size={16} />
                </Link>
            </div>
        </article>
    );
}

type ServiceExplorerProps = {
    services: Service[];
    categories: ServiceCategory[];
};

export function ServiceExplorer({
    services,
    categories,
}: ServiceExplorerProps) {
    const [activeCategory, setActiveCategory] = useState("All");

    const shouldReduceMotion = useReducedMotion();

    const categoryFilters: ServiceCategoryFilter[] = useMemo(
        () => [
            { label: "All Services", value: "All" },
            ...categories.map((category) => ({
                label: category.name,
                value: category.slug,
            })),
        ],
        [categories]
    );

    const filteredServices = useMemo(() => {
        if (activeCategory === "All") {
            return services;
        }

        return services.filter(
            (service) => service.category.slug === activeCategory
        );
    }, [activeCategory, services]);

    const activeCategoryLabel =
        categoryFilters.find(
            (category) => category.value === activeCategory
        )?.label ?? "All Services";

    const gridVariants = {
        hidden: {
            opacity: shouldReduceMotion ? 1 : 0,
        },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: shouldReduceMotion ? 0 : 0.06,
            },
        },
    };

    const cardVariants = {
        hidden: {
            opacity: shouldReduceMotion ? 1 : 0,
            y: shouldReduceMotion ? 0 : 12,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: shouldReduceMotion ? 0 : 0.3,
                ease: "easeOut" as const,
            },
        },
    };

    return (
        <section
            id="service-list"
            className="scroll-mt-28"
            aria-label="Our grooming services"
        >
            {/* Category filters */}
            <div className="mb-8 border-b border-[#E7E0D7] pb-5">
                <div
                    className="flex gap-2 overflow-x-auto pb-2"
                    aria-label="Filter services by category"
                >
                    {categoryFilters.map((category) => {
                        const isActive =
                            activeCategory === category.value;

                        return (
                            <button
                                key={category.value}
                                type="button"
                                aria-pressed={isActive}
                                onClick={() =>
                                    setActiveCategory(category.value)
                                }
                                className={`shrink-0 border px-4 py-3 text-xs font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#702C3B] focus-visible:ring-offset-2 sm:px-5 ${isActive
                                        ? "border-[#702C3B] bg-[#702C3B] text-white"
                                        : "border-[#E7E0D7] bg-white text-[#77716B] hover:border-[#702C3B]/50 hover:text-[#702C3B]"
                                    }`}
                            >
                                {category.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Result count */}
            <div className="mb-7 flex items-center justify-between gap-4">
                <p
                    className="text-sm text-[#77716B]"
                    aria-live="polite"
                    aria-atomic="true"
                >
                    Showing{" "}
                    <span className="font-semibold text-[#252220]">
                        {filteredServices.length}
                    </span>{" "}
                    {filteredServices.length === 1
                        ? "service"
                        : "services"}
                    {activeCategory !== "All" && (
                        <>
                            {" "}
                            in{" "}
                            <span className="font-semibold text-[#252220]">
                                {activeCategoryLabel}
                            </span>
                        </>
                    )}
                </p>

                {activeCategory !== "All" && (
                    <button
                        type="button"
                        onClick={() => setActiveCategory("All")}
                        className="shrink-0 text-xs font-semibold text-[#702C3B] underline underline-offset-4 transition-colors hover:text-[#51202C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#702C3B]"
                    >
                        Clear filter
                    </button>
                )}
            </div>

            {/* Service cards */}
            {filteredServices.length > 0 ? (
                <motion.div
                    key={activeCategory}
                    variants={gridVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
                >
                    {filteredServices.map((service) => (
                        <motion.div
                            key={service.id}
                            variants={cardVariants}
                            className="h-full"
                        >
                            <ServiceCard service={service} />
                        </motion.div>
                    ))}
                </motion.div>
            ) : (
                <div className="border border-dashed border-[#E7E0D7] px-6 py-16 text-center">
                    <Scissors
                        size={30}
                        strokeWidth={1.2}
                        className="mx-auto mb-4 text-[#A65C68]"
                    />

                    <h3 className="font-[var(--font-playfair)] text-2xl text-[#252220]">
                        No services found
                    </h3>

                    <p className="mt-2 text-sm text-[#77716B]">
                        Try selecting another category to explore our services.
                    </p>

                    <button
                        type="button"
                        onClick={() => setActiveCategory("All")}
                        className="mt-5 text-sm font-semibold text-[#702C3B] underline underline-offset-4 hover:text-[#51202C]"
                    >
                        View all services
                    </button>
                </div>
            )}
        </section>
    );
}


// "use client";

// import { useMemo, useState } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//     ArrowUpRight,
//     Clock3,
//     Scissors,
//     Sparkles,
// } from "lucide-react";

// import {
//     services,
//     serviceCategories,
//     type Service,
//     type ServiceCategory,
// } from "@/data/services";

// const currencyFormatter = new Intl.NumberFormat("en-US", {
//     style: "currency",
//     currency: "USD",
//     maximumFractionDigits: 0,
// });

// function formatDuration(minutes: number) {
//     const hours = Math.floor(minutes / 60);
//     const remainingMinutes = minutes % 60;

//     if (hours === 0) {
//         return `${minutes} min`;
//     }

//     if (remainingMinutes === 0) {
//         return `${hours} hr`;
//     }

//     return `${hours} hr ${remainingMinutes} min`;
// }

// function ServiceCard({ service }: { service: Service }) {
//     return (
//         <article className="group flex h-full flex-col overflow-hidden border border-[#E7E0D7] bg-white transition-colors duration-300 hover:border-[#702C3B]/40">
//             {/* Image */}
//             <div className="relative aspect-[5/3] overflow-hidden bg-[#F0EBE3]">
//                 {service.image ? (
//                     <Image
//                         src={service.image}
//                         alt={service.imageAlt || service.name}
//                         fill
//                         sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
//                         quality={75}
//                         className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
//                     />
//                 ) : (
//                     <div className="flex h-full items-center justify-center">
//                         <Scissors
//                             size={36}
//                             strokeWidth={1}
//                             className="text-[#702C3B]/40"
//                         />
//                     </div>
//                 )}

//                 {service.featured && (
//                     <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 bg-[#702C3B] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-white">
//                         <Sparkles size={12} />
//                         Signature service
//                     </span>
//                 )}

//                 <span className="absolute bottom-4 left-4 bg-white/95 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#702C3B]">
//                     {service.category}
//                 </span>
//             </div>

//             {/* Details */}
//             <div className="flex flex-1 flex-col p-5 sm:p-6">
//                 <div className="flex items-start justify-between gap-4">
//                     <h3 className="font-[var(--font-playfair)] text-2xl leading-tight text-[#252220] transition-colors duration-300 group-hover:text-[#702C3B]">
//                         {service.name}
//                     </h3>

//                     <p className="shrink-0 text-lg font-semibold tabular-nums text-[#702C3B]">
//                         {currencyFormatter.format(service.price)}
//                     </p>
//                 </div>

//                 <p className="mt-3 flex-1 text-sm leading-7 text-[#77716B]">
//                     {service.description}
//                 </p>

//                 <div className="mt-6 flex items-center gap-2 border-t border-[#E7E0D7] pt-5 text-xs font-medium text-[#77716B]">
//                     <Clock3 size={15} strokeWidth={1.6} />
//                     <span>{formatDuration(service.durationMinutes)}</span>
//                 </div>

//                 <Link
//                     href={`/book?service=${encodeURIComponent(service.slug)}`}
//                     className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 border border-[#702C3B] px-5 py-3 text-sm font-semibold text-[#702C3B] transition-colors duration-300 hover:bg-[#702C3B] hover:text-white"
//                 >
//                     Book this service
//                     <ArrowUpRight size={16} />
//                 </Link>
//             </div>
//         </article>
//     );
// }

// type ServiceExplorerProps = {
//     services: Service[];
//     categories: Array<{
//         label: string;
//         value: ServiceCategory | "All";
//     }>;
// };

// export function ServiceExplorer({
//     services,
//     categories,
// }: ServiceExplorerProps) {
//     const [activeCategory, setActiveCategory] = useState<
//         ServiceCategory | "All"
//     >("All");

//     const shouldReduceMotion = useReducedMotion();

//     const filteredServices = useMemo(() => {
//         if (activeCategory === "All") {
//             return services;
//         }

//         return services.filter(
//             (service) => service.category === activeCategory
//         );
//     }, [activeCategory]);

//     const gridVariants = {
//         hidden: {
//             opacity: 0,
//         },
//         visible: {
//             opacity: 1,
//             transition: {
//                 staggerChildren: shouldReduceMotion ? 0 : 0.07,
//             },
//         },
//     };

//     const cardVariants = {
//         hidden: {
//             opacity: shouldReduceMotion ? 1 : 0,
//             y: shouldReduceMotion ? 0 : 12,
//         },
//         visible: {
//             opacity: 1,
//             y: 0,
//             transition: {
//                 duration: shouldReduceMotion ? 0 : 0.3,
//                 ease: "easeOut" as const,
//             },
//         },
//     };

//     return (
//         <section id="service-list" className="scroll-mt-28">
//             {/* Category filters */}
//             <div className="mb-8 border-b border-[#E7E0D7] pb-5">
//                 <div
//                     className="flex gap-2 overflow-x-auto pb-2"
//                     aria-label="Filter services by category"
//                 >
//                     {categories.map((category) => {
//                         const isActive = activeCategory === category.value;

//                         return (
//                             <button
//                                 key={category.value}
//                                 type="button"
//                                 aria-pressed={isActive}
//                                 onClick={() => setActiveCategory(category.value)}
//                                 className={`shrink-0 border px-4 py-3 text-xs font-semibold transition-colors duration-200 sm:px-5 ${isActive
//                                         ? "border-[#702C3B] bg-[#702C3B] text-white"
//                                         : "border-[#E7E0D7] bg-white text-[#77716B] hover:border-[#702C3B]/50 hover:text-[#702C3B]"
//                                     }`}
//                             >
//                                 {category.label}
//                             </button>
//                         );
//                     })}
//                 </div>
//             </div>

//             {/* Result count */}
//             <div className="mb-7 flex items-center justify-between gap-4">
//                 <p className="text-sm text-[#77716B]" aria-live="polite">
//                     Showing{" "}
//                     <span className="font-semibold text-[#252220]">
//                         {filteredServices.length}
//                     </span>{" "}
//                     {filteredServices.length === 1 ? "service" : "services"}
//                     {activeCategory !== "All" && (
//                         <>
//                             {" "}
//                             in{" "}
//                             <span className="font-semibold text-[#252220]">
//                                 {activeCategory}
//                             </span>
//                         </>
//                     )}
//                 </p>

//                 {activeCategory !== "All" && (
//                     <button
//                         type="button"
//                         onClick={() => setActiveCategory("All")}
//                         className="text-xs font-semibold text-[#702C3B] underline underline-offset-4 transition-colors hover:text-[#51202C]"
//                     >
//                         Clear filter
//                     </button>
//                 )}
//             </div>

//             {/* Service cards */}
//             <motion.div
//                 key={activeCategory}
//                 variants={gridVariants}
//                 initial="hidden"
//                 animate="visible"
//                 className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
//             >
//                 {filteredServices.map((service) => (
//                     <motion.div key={service.id} variants={cardVariants}>
//                         <ServiceCard service={service} />
//                     </motion.div>
//                 ))}
//             </motion.div>

//             {filteredServices.length === 0 && (
//                 <div className="border border-dashed border-[#E7E0D7] px-6 py-16 text-center">
//                     <Scissors
//                         size={30}
//                         strokeWidth={1.2}
//                         className="mx-auto mb-4 text-[#A65C68]"
//                     />
//                     <h3 className="font-[var(--font-playfair)] text-2xl text-[#252220]">
//                         No services found
//                     </h3>
//                     <p className="mt-2 text-sm text-[#77716B]">
//                         Try selecting another category to explore our services.
//                     </p>
//                 </div>
//             )}
//         </section>
//     );
// }