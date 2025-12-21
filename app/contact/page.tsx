import { Button } from "@/components/ui/Button";

export default function ContactPage() {
    return (
        <div className="container mx-auto px-4 py-12">
            <header className="mb-12 text-center">
                <h1 className="font-serif text-4xl font-bold text-primary mb-4">Contact Us</h1>
                <p className="text-xl text-gray-600">We'd love to hear from you. Reach out today.</p>
            </header>

            <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-md border border-gray-100">
                {/* 👇 YOUR FORMSPREE LINK IS NOW ACTIVE BELOW */}
                <form
                    action="https://formspree.io/f/xqezljwa"
                    method="POST"
                    className="space-y-6"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium text-gray-700">Full Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/50"
                                placeholder="John Doe"
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/50"
                                placeholder="john@example.com"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="subject" className="text-sm font-medium text-gray-700">Subject</label>
                        <input
                            type="text"
                            id="subject"
                            name="subject"
                            required
                            className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/50"
                            placeholder="Admissions Inquiry"
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-medium text-gray-700">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            rows={5}
                            required
                            className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/50"
                            placeholder="How can we help you?"
                        />
                    </div>

                    <Button type="submit" className="w-full md:w-auto">Send Message</Button>
                </form>

                <div className="mt-8 pt-8 border-t border-gray-100 text-center text-sm text-gray-500">
                    <p>Or call us directly at <strong>+234 916 410 8484</strong></p>
                </div>
            </div>
        </div>
    );
}