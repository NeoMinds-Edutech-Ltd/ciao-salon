import { Quote, Star } from "lucide-react";

import { testimonialsContent } from "@/data/home";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Stagger, StaggerItem } from "@/components/shared/stagger";

export function TestimonialsSection() {
    return (
        <section className="section-spacing bg-white">
            <Container>
                <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
                    <SectionHeading
                        eyebrow={testimonialsContent.eyebrow}
                        title={testimonialsContent.title}
                        description={testimonialsContent.description}
                        align="center"
                    />
                </div>

                <Stagger className="grid gap-5 md:grid-cols-3">
                    {testimonialsContent.testimonials.map((testimonial) => (
                        <StaggerItem key={testimonial.id}>
                            <article className="flex h-full flex-col border border-[#E7E0D7] bg-[#F8F5F0] p-7 transition-colors duration-300 hover:border-[#702C3B]/40 sm:p-8">
                                <div className="mb-7 flex items-center justify-between">
                                    <div className="flex items-center gap-1 text-[#A65C68]">
                                        {Array.from({ length: 5 }).map((_, index) => (
                                            <Star
                                                key={index}
                                                size={14}
                                                fill="currentColor"
                                                strokeWidth={1.5}
                                            />
                                        ))}
                                    </div>

                                    <Quote
                                        size={28}
                                        strokeWidth={1.2}
                                        className="text-[#702C3B]/30"
                                    />
                                </div>

                                <blockquote className="flex-1 font-[var(--font-playfair)] text-lg leading-relaxed text-[#252220] sm:text-xl">
                                    “{testimonial.quote}”
                                </blockquote>

                                <div className="mt-8 border-t border-[#E7E0D7] pt-5">
                                    <p className="text-sm font-semibold text-[#252220]">
                                        {testimonial.name}
                                    </p>
                                    <p className="mt-1 text-xs tracking-wide text-[#77716B]">
                                        {testimonial.service}
                                    </p>
                                </div>
                            </article>
                        </StaggerItem>
                    ))}
                </Stagger>
            </Container>
        </section>
    );
}