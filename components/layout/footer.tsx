
import Link from "next/link";
import { ArrowUpRight, Camera } from "lucide-react";

import { siteConfig } from "@/config/site";
import { Container } from "@/components/shared/container";

export function Footer() {
    return (
        <footer className="bg-background-dark text-white">
            <Container className="py-16 lg:py-20">

                <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

                    <div className="lg:col-span-2">
                        <Link href="/" className="font-display text-4xl">
                            Ciao<span className="text-brand-light">.</span>
                        </Link>

                        <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">
                            The art of looking sharp. Experience premium grooming,
                            exceptional service, and attention to every detail.
                        </p>

                        <p className="mt-6 text-xs uppercase tracking-widest text-white/40">
                            Houston, Texas, USA
                        </p>
                    </div>

                    <div>
                        <h3 className="font-sans text-xs font-bold uppercase tracking-widest">
                            Explore
                        </h3>

                        <ul className="mt-6 space-y-4">
                            {siteConfig.navigation.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-sm text-white/55 transition-colors hover:text-white"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-sans text-xs font-bold uppercase tracking-widest">
                            Get in touch
                        </h3>

                        <div className="mt-6 space-y-4 text-sm text-white/55">
                            {siteConfig.contact.phone && (
                                <p>{siteConfig.contact.phone}</p>
                            )}

                            {siteConfig.contact.email && (
                                <p>{siteConfig.contact.email}</p>
                            )}

                            <p>Houston, Texas, USA</p>

                            {siteConfig.social.instagram && (
                                <Link
                                    href={siteConfig.social.instagram}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 hover:text-white"
                                >
                                    <Camera size={16} />
                                    Instagram
                                    <ArrowUpRight size={13} />
                                </Link>
                            )}
                        </div>
                    </div>
                </div>

                <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
                    <p>
                        © {new Date().getFullYear()} Ciao Salon. All rights reserved.
                    </p>

                    <p>Crafted with attention to detail.</p>
                </div>
            </Container>
        </footer>
    );
}
