import Link from "next/link";
import { ArrowRight, Trophy } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function News() {
    return (
        <section className="py-20 bg-surface">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center mb-12">
                    <div>
                        <h2 className="text-3xl font-serif font-bold text-primary mb-2">
                            Latest News & Events
                        </h2>
                        <p className="text-gray-600">See what's happening at Prince Dao Schools.</p>
                    </div>
                    <Button variant="outline" className="hidden md:inline-flex mt-4 md:mt-0" asChild>
                        <Link href="/news">View All News</Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Featured News Item */}
                    <div className="md:col-span-2 bg-white rounded-lg shadow-md overflow-hidden border border-gray-100 group hover:shadow-lg transition-shadow">
                        <div className="relative h-64 bg-gray-200">
                            {/* Placeholder for news image */}
                            <div className="absolute inset-0 flex items-center justify-center text-gray-400 bg-gray-100">
                                <Trophy className="h-16 w-16" />
                            </div>
                        </div>
                        <div className="p-8">
                            <div className="flex items-center space-x-2 text-sm text-accent font-semibold mb-2">
                                <Trophy className="h-4 w-4" />
                                <span>Achievement</span>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                                Victory at 'I Beg To Differ' Tournament
                            </h3>
                            <p className="text-gray-600 mb-6">
                                Our very own Mariam Adekunle has made us proud by emerging victorious in the prestigious student debate tournament. A testament to our commitment to excellence!
                            </p>
                            <Link href="#" className="inline-flex items-center text-primary font-medium hover:underline">
                                Read Full Story <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </div>
                    </div>

                    {/* Smaller News Items List */}
                    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                        <h3 className="font-bold text-lg mb-6 border-b pb-2">Upcoming Events</h3>
                        <ul className="space-y-6">
                            <li className="group">
                                <span className="block text-xs font-bold text-secondary uppercase tracking-wide">Oct 15</span>
                                <Link href="#" className="block text-gray-900 font-medium group-hover:text-primary transition-colors">
                                    Entrance Examinations for 2026 Session
                                </Link>
                            </li>
                            <li className="group">
                                <span className="block text-xs font-bold text-secondary uppercase tracking-wide">Nov 02</span>
                                <Link href="#" className="block text-gray-900 font-medium group-hover:text-primary transition-colors">
                                    Inter-House Sports Competition
                                </Link>
                            </li>
                            <li className="group">
                                <span className="block text-xs font-bold text-secondary uppercase tracking-wide">Dec 10</span>
                                <Link href="#" className="block text-gray-900 font-medium group-hover:text-primary transition-colors">
                                    End of Year Party & Awards Night
                                </Link>
                            </li>
                        </ul>
                        <Button variant="ghost" className="w-full mt-6 justify-between" asChild>
                            <Link href="/calendar">View Full Calendar <ArrowRight className="h-4 w-4" /></Link>
                        </Button>
                    </div>
                </div>

                <div className="mt-8 text-center md:hidden">
                    <Button variant="outline" asChild>
                        <Link href="/news">View All News</Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}
