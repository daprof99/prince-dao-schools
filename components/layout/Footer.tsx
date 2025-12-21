import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-primary text-white">
            <div className="container mx-auto px-4 py-12 md:px-6">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {/* School Info */}
                    <div className="space-y-4">
                        <h3 className="font-serif text-lg font-bold">Prince Dao Schools</h3>
                        <p className="text-sm text-white/80 max-w-xs">
                            Bringing back the lost glory of primary education. To produce
                            first-class pupils fit for the 21st century.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h3 className="font-serif text-lg font-bold">Quick Links</h3>
                        <ul className="space-y-2 text-sm text-white/80">
                            <li>
                                <Link href="/about" className="hover:text-secondary">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/academics" className="hover:text-secondary">
                                    Academics
                                </Link>
                            </li>
                            <li>
                                <Link href="/admissions" className="hover:text-secondary">
                                    Admissions
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="hover:text-secondary">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4">
                        <h3 className="font-serif text-lg font-bold">Contact Us</h3>
                        <ul className="space-y-3 text-sm text-white/80">
                            <li className="flex items-start space-x-3">
                                <MapPin className="h-5 w-5 shrink-0 text-secondary" />
                                <span>
                                    7, Salami B. Olukotun Street, Solomade Estate, Ikorodu, Lagos
                                </span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone className="h-5 w-5 shrink-0 text-secondary" />
                                <span>+234 916 410 8484</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail className="h-5 w-5 shrink-0 text-secondary" />
                                <span>info@princedaoschools.com</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-white/60">
                    © {new Date().getFullYear()} Prince Dao Schools. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
