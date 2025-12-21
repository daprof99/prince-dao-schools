import { Button } from "@/components/ui/Button";
import Link from "next/link";

export function Motto() {
    return (
        <section className="bg-accent py-16 text-white text-center">
            <div className="container mx-auto px-4">
                <h2 className="font-serif text-3xl font-bold md:text-5xl mb-6">
                    "Knowledge is Light"
                </h2>
                <p className="text-xl md:text-2xl font-light opacity-90 mb-8 max-w-2xl mx-auto">
                    Illuminating the path to academic excellence and moral rectitude.
                </p>
                <Button variant="secondary" size="lg" asChild>
                    <Link href="/contact">Join Our Community</Link>
                </Button>
            </div>
        </section>
    );
}
