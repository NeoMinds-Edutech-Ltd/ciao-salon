import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { galleryContent } from "@/data/home";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

export function GallerySection() {
    return (
        <section id="gallery" className="section-spacing bg-[#F8F5F0]">
            <Container>
                <div className="mb-12 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
                    <div className="max-w-2xl">
                        <SectionHeading
                            eyebrow={galleryContent.eyebrow}
                            title={galleryContent.title}
                            description={galleryContent.description}
                            align="left"
                        />
                    </div>

                    <Reveal direction="up">
                        <Link
                            href="/gallery"
                            className="group inline-flex w-fit items-center gap-2 border-b border-[#702C3B]/40 pb-2 text-sm font-semibold text-[#702C3B] transition-colors hover:border-[#51202C] hover:text-[#51202C]"
                        >
                            Explore our gallery
                            <ArrowUpRight
                                size={16}
                                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                        </Link>
                    </Reveal>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:grid-rows-2">
                    {galleryContent.images.map((image, index) => (
                        <Reveal
                            key={image.id}
                            delay={index * 0.07}
                            className={
                                index === 0
                                    ? "sm:col-span-2 md:col-span-2 md:row-span-2"
                                    : "min-w-0"
                            }
                        >
                            <Link
                                href="/gallery"
                                aria-label={`View gallery: ${image.label}`}
                                className="group relative block h-full min-h-[260px] overflow-hidden bg-[#E7E0D7] sm:min-h-[280px] md:min-h-0"
                            >
                                <div
                                    className={`relative h-full min-h-[260px] overflow-hidden ${index === 0
                                            ? "md:min-h-[580px]"
                                            : "md:min-h-[280px]"
                                        }`}
                                >
                                    <Image
                                        src={image.src}
                                        alt={image.alt}
                                        fill
                                        quality={75}
                                        sizes={
                                            index === 0
                                                ? "(max-width: 767px) 100vw, (max-width: 1023px) 100vw, 66vw"
                                                : "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 34vw"
                                        }
                                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white sm:p-6">
                                        <span className="text-sm font-medium tracking-wide">
                                            {image.label}
                                        </span>

                                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/50 transition-colors duration-300 group-hover:bg-white group-hover:text-[#252220]">
                                            <ArrowUpRight size={17} />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </Reveal>
                    ))}
                </div>
            </Container>
        </section>
    );
}