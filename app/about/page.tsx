import { MapPin } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="container mx-auto px-4 py-12">
            <header className="mb-12 text-center">
                <h1 className="font-serif text-4xl font-bold text-primary mb-4">About Us</h1>
                <p className="text-xl text-gray-600">Our journey, mission, and where to find us.</p>
            </header>

            {/* History & Mission */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
                <div className="bg-surface p-8 rounded-lg shadow-sm">
                    <h2 className="font-serif text-2xl font-bold text-secondary mb-4">Our History</h2>
                    <p className="text-gray-700 leading-relaxed">
                        Prince Dao Nursery and Primary School and Prince Dao College were established with a vision to revolutionize education in our community. Since our inception in 2016 (College), we have been committed to producing students who excel both academically and morally.
                    </p>
                </div>
                <div className="bg-surface p-8 rounded-lg shadow-sm border-l-4 border-accent">
                    <h2 className="font-serif text-2xl font-bold text-accent mb-4">Our Mission</h2>
                    <p className="text-gray-700 leading-relaxed text-lg font-medium">
                        "To produce first-class pupils fit for the 21st century and morally upright."
                    </p>
                    <p className="mt-4 text-gray-600">
                        We believe that true education combines intellectual growth with character development. "Knowledge is Light" guides everything we do.
                    </p>
                </div>
            </section>

            {/* Location */}
            <section className="space-y-6">
                <div className="text-center">
                    <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
                        <MapPin className="h-8 w-8 text-primary" />
                    </div>
                    <h2 className="font-serif text-2xl font-bold text-primary">Our Location</h2>
                    <p className="text-gray-600">7, Salami B. Olukotun Street, Solomade Estate, Ikorodu, Lagos</p>
                </div>

                {/* Map Placeholder */}
                <div className="w-full h-[400px] bg-gray-200 rounded-xl overflow-hidden shadow-inner flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-gray-300 animate-pulse" />
                    <span className="relative z-10 font-medium text-gray-500">Google Map Placeholder</span>
                </div>
            </section>
        </div>
    );
}
