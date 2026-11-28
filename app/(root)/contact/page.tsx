import type { Metadata } from "next";
import Link from "next/link";
import {
    ArrowRight,
    ArrowUpRight,
    Clock3,
    MapPin,
    Phone,
    Mail,
} from "lucide-react";

import { siteConfig } from "@/config/site";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { ButtonLink } from "@/components/ui/button";
import { ContactForm } from "@/components/contact/contact-form";
import { FaFacebook, FaInstagram } from "react-icons/fa";

export const metadata: Metadata = {
    title: "Contact Us | Ciao Salon",
    description:
        "Get in touch with Ciao Salon in Houston, Texas. Find our location, opening hours, contact details, and send us an enquiry.",
};

const socialIcons = {
    FaInstagram,
    FaFacebook,
};

export default function ContactPage() {
    const { contact } = siteConfig;

    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        contact.mapsQuery,
    )}`;

    const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
        contact.mapsQuery,
    )}&output=embed`;

    return (
        <main className="overflow-hidden bg-[#F8F5F0]">
            {/* Hero */}
            <section className="bg-[#211D1B] py-24 text-white sm:py-28 lg:py-32">
                <Container>
                    <Reveal>
                        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#D5A9AF]">
                            We would love to hear from you
                        </p>

                        <div className="grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
                            <h1 className="max-w-3xl font-[family-name:var(--font-playfair)] text-5xl leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                                Let's make your next visit a good one.
                            </h1>

                            <p className="max-w-md text-sm leading-8 text-white/65 sm:text-base">
                                Have a question about our services, need help planning your
                                visit, or simply want to say hello? Get in touch with our
                                team.
                            </p>
                        </div>
                    </Reveal>
                </Container>
            </section>

            {/* Contact details and form */}
            <section className="py-20 sm:py-24 lg:py-32">
                <Container>
                    <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
                        {/* Information */}
                        <Reveal>
                            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#702C3B]">
                                Contact information
                            </p>

                            <h2 className="font-[family-name:var(--font-playfair)] text-4xl leading-tight text-[#252220] sm:text-5xl">
                                Find us. Call us. Say hello.
                            </h2>

                            <p className="mt-6 max-w-md text-sm leading-8 text-[#77716B]">
                                We are based in Houston, Texas. Whether you're planning
                                your first visit or have a question about an upcoming
                                appointment, we're happy to help.
                            </p>

                            <div className="mt-10 space-y-8">
                                {/* Location */}
                                <div className="flex gap-5">
                                    <div className="flex size-11 shrink-0 items-center justify-center bg-[#F0EBE3] text-[#702C3B]">
                                        <MapPin size={19} strokeWidth={1.6} />
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-semibold text-[#252220]">
                                            Our location
                                        </h3>

                                        <p className="mt-2 text-sm leading-7 text-[#77716B]">
                                            {contact.address}
                                        </p>

                                        <p className="mt-1 text-sm text-[#77716B]">
                                            Houston, Texas, USA
                                        </p>

                                        <a
                                            href={mapsUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#702C3B] transition-colors hover:text-[#51202C]"
                                        >
                                            Get directions
                                            <ArrowUpRight size={15} />
                                        </a>
                                    </div>
                                </div>

                                {/* Phone */}
                                <div className="flex gap-5">
                                    <div className="flex size-11 shrink-0 items-center justify-center bg-[#F0EBE3] text-[#702C3B]">
                                        <Phone size={19} strokeWidth={1.6} />
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-semibold text-[#252220]">
                                            Give us a call
                                        </h3>

                                        <a
                                            href={`tel:${contact.phoneHref}`}
                                            className="mt-2 block text-sm text-[#77716B] transition-colors hover:text-[#702C3B]"
                                        >
                                            {contact.phone}
                                        </a>
                                    </div>
                                </div>

                                {/* Email */}
                                <div className="flex gap-5">
                                    <div className="flex size-11 shrink-0 items-center justify-center bg-[#F0EBE3] text-[#702C3B]">
                                        <Mail size={19} strokeWidth={1.6} />
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-semibold text-[#252220]">
                                            Send us an email
                                        </h3>

                                        <a
                                            href={`mailto:${contact.email}`}
                                            className="mt-2 block break-all text-sm text-[#77716B] transition-colors hover:text-[#702C3B]"
                                        >
                                            {contact.email}
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Social links */}
                            <div className="mt-12 border-t border-[#E7E0D7] pt-8">
                                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#514B46]">
                                    Follow along
                                </h3>

                                <div className="mt-5 flex flex-wrap gap-3">
                                    {contact.socials.map((social) => {
                                        const Icon =
                                            socialIcons[
                                            social.label as keyof typeof socialIcons
                                            ];

                                        return (
                                            <a
                                                key={social.label}
                                                href={social.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`Visit our ${social.label} page`}
                                                className="inline-flex items-center gap-2 border border-[#DED6CC] px-4 py-3 text-xs font-semibold text-[#514B46] transition-colors duration-300 hover:border-[#702C3B] hover:bg-[#702C3B] hover:text-white"
                                            >
                                                {Icon && <Icon size={16} />}
                                                {social.label}
                                                <ArrowUpRight size={13} />
                                            </a>
                                        );
                                    })}
                                </div>
                            </div>
                        </Reveal>

                        {/* Form */}
                        <Reveal className="bg-white p-6 shadow-[0_12px_50px_rgba(37,34,32,0.045)] sm:p-10 lg:p-12">
                            <div className="mb-10">
                                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#702C3B]">
                                    Send an enquiry
                                </p>

                                <h2 className="font-[family-name:var(--font-playfair)] text-3xl text-[#252220] sm:text-4xl">
                                    How can we help?
                                </h2>

                                <p className="mt-4 text-sm leading-7 text-[#77716B]">
                                    Fill in the details below and we'll get back to you.
                                </p>
                            </div>

                            <ContactForm />
                        </Reveal>
                    </div>
                </Container>
            </section>

            {/* Opening hours */}
            <section className="bg-[#F0EBE3] py-20 sm:py-24">
                <Container>
                    <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
                        <Reveal>
                            <div className="flex size-12 items-center justify-center bg-[#702C3B] text-white">
                                <Clock3 size={21} strokeWidth={1.5} />
                            </div>

                            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.22em] text-[#702C3B]">
                                Plan your visit
                            </p>

                            <h2 className="mt-4 font-[family-name:var(--font-playfair)] text-4xl leading-tight text-[#252220] sm:text-5xl">
                                Time well spent.
                            </h2>

                            <p className="mt-5 max-w-sm text-sm leading-8 text-[#77716B]">
                                Take a look at our opening hours before visiting. For
                                appointments, we recommend booking ahead.
                            </p>

                            <ButtonLink href="/book" className="mt-8">
                                Book an appointment
                                <ArrowUpRight size={17} />
                            </ButtonLink>
                        </Reveal>

                        <Reveal>
                            <div className="border-y border-[#D8CFC4]">
                                {contact.openingHours.map((item) => (
                                    <div
                                        key={item.day}
                                        className="flex items-center justify-between gap-4 border-b border-[#D8CFC4] py-5 last:border-b-0"
                                    >
                                        <span className="text-sm font-medium text-[#514B46]">
                                            {item.day}
                                        </span>

                                        <span
                                            className={`text-sm ${item.hours.toLowerCase() === "closed"
                                                    ? "text-[#A65C68]"
                                                    : "text-[#77716B]"
                                                }`}
                                        >
                                            {item.hours}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <p className="mt-5 text-xs leading-6 text-[#898179]">
                                Opening hours are subject to change on public holidays.
                                Please contact us if you need to confirm availability.
                            </p>
                        </Reveal>
                    </div>
                </Container>
            </section>

            {/* Google Maps */}
            <section className="py-20 sm:py-24 lg:py-28">
                <Container>
                    <Reveal className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#702C3B]">
                                Visit Ciao Salon
                            </p>

                            <h2 className="font-[family-name:var(--font-playfair)] text-4xl text-[#252220] sm:text-5xl">
                                Find your way to us.
                            </h2>

                            <p className="mt-4 text-sm leading-7 text-[#77716B]">
                                Visit us in Houston, Texas.
                            </p>
                        </div>

                        <a
                            href={mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#702C3B] transition-colors hover:text-[#51202C]"
                        >
                            Open in Google Maps
                            <ArrowUpRight size={17} />
                        </a>
                    </Reveal>

                    <Reveal>
                        <div className="relative aspect-[16/9] min-h-[300px] overflow-hidden bg-[#E7E0D7] sm:min-h-[420px]">
                            <iframe
                                title="Ciao Salon location on Google Maps"
                                src={mapsEmbedUrl}
                                width="100%"
                                height="100%"
                                style={{
                                    border: 0,
                                    position: "absolute",
                                    inset: 0,
                                }}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                allowFullScreen
                            />
                        </div>

                        <p className="mt-4 text-xs leading-6 text-[#898179]">
                            The map currently uses the configured Houston search location.
                            Update the address in the site configuration to display the
                            salon's exact location.
                        </p>
                    </Reveal>
                </Container>
            </section>

            {/* Booking CTA */}
            <section className="bg-brand-dark py-20 text-white sm:py-24">
                <Container>
                    <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                        <div className="max-w-2xl">
                            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-white/65">
                                Ready when you are
                            </p>

                            <h2 className="font-[family-name:var(--font-playfair)] text-4xl leading-tight sm:text-5xl">
                                Your next great haircut starts here.
                            </h2>

                            <p className="mt-5 max-w-xl text-sm leading-7 text-white/75">
                                Explore our services and make time for an experience
                                built around you.
                            </p>
                        </div>

                        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                            <ButtonLink
                                href="/book"
                                className="text-brand"
                            >
                                Book your appointment
                                <ArrowUpRight size={17} />
                            </ButtonLink>

                            <Link
                                href="/services"
                                className="inline-flex min-h-14 items-center justify-center gap-2 border border-white/40 px-6 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:!text-brand-dark"
                            >
                                Explore services
                                <ArrowRight size={17} />
                            </Link>
                        </div>
                    </Reveal>
                </Container>
            </section>
        </main>
    );
}