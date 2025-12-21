import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { BookOpen, GraduationCap } from "lucide-react";

export default function AcademicsPage() {
    return (
        <div className="container mx-auto px-4 py-12">
            <header className="mb-12 text-center">
                <h1 className="font-serif text-4xl font-bold text-primary mb-4">Academics</h1>
                <p className="text-xl text-gray-600">Excellence at every stage of learning.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Nursery & Primary */}
                <div className="bg-surface rounded-xl shadow-md overflow-hidden border border-gray-100 flex flex-col">
                    <div className="h-48 bg-primary/10 flex items-center justify-center">
                        <BookOpen className="h-24 w-24 text-primary opacity-80" />
                    </div>
                    <div className="p-8 flex-1 flex flex-col">
                        <h2 className="font-serif text-2xl font-bold text-primary mb-4">Nursery & Primary</h2>
                        <p className="text-gray-700 mb-6 flex-1">
                            We focus on building a solid foundation in literacy, numeracy, and cognitive development. Our curriculum is designed to spark curiosity and foster a love for learning in a nurturing environment.
                        </p>
                        <ul className="mb-8 space-y-2 text-sm text-gray-600">
                            <li className="flex items-center"><span className="w-2 h-2 bg-secondary rounded-full mr-2"></span>Montessori Approach</li>
                            <li className="flex items-center"><span className="w-2 h-2 bg-secondary rounded-full mr-2"></span>Phonics & Reading</li>
                            <li className="flex items-center"><span className="w-2 h-2 bg-secondary rounded-full mr-2"></span>Creative Arts</li>
                        </ul>
                        <Button variant="outline" className="w-full" asChild>
                            <Link href="/admissions">Apply for Primary</Link>
                        </Button>
                    </div>
                </div>

                {/* College */}
                <div className="bg-surface rounded-xl shadow-md overflow-hidden border border-gray-100 flex flex-col">
                    <div className="h-48 bg-secondary/10 flex items-center justify-center">
                        <GraduationCap className="h-24 w-24 text-primary opacity-80" />
                    </div>
                    <div className="p-8 flex-1 flex flex-col">
                        <h2 className="font-serif text-2xl font-bold text-primary mb-4">College (Secondary)</h2>
                        <p className="text-gray-700 mb-6 flex-1">
                            Our College arm prepares students for the future with a rigorous curriculum focused on Science, Arts, and Commercial subjects. We emphasize critical thinking, moral leadership, and external competition success.
                        </p>
                        <ul className="mb-8 space-y-2 text-sm text-gray-600">
                            <li className="flex items-center"><span className="w-2 h-2 bg-accent rounded-full mr-2"></span>WAEC & NECO Preparation</li>
                            <li className="flex items-center"><span className="w-2 h-2 bg-accent rounded-full mr-2"></span>STEM Focus</li>
                            <li className="flex items-center"><span className="w-2 h-2 bg-accent rounded-full mr-2"></span>Leadership Training</li>
                        </ul>
                        <Button variant="outline" className="w-full" asChild>
                            <Link href="/admissions">Apply for College</Link>
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
