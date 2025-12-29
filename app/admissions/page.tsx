import { Button } from '@/components/ui/Button'
import Link from 'next/link'
import { Download, CheckCircle } from 'lucide-react'

export default function AdmissionsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <header className="mb-12 text-center">
        <h1 className="font-serif text-4xl font-bold text-primary mb-4">
          Admissions
        </h1>
        <p className="text-xl text-gray-600">
          Join the Prince Dao family in 4 simple steps.
        </p>
      </header>

      <div className="max-w-4xl mx-auto">
        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {[
            {
              step: 1,
              title: 'Purchase Form',
              desc: 'Obtain an admission form from the school administrative office or download it below.',
            },
            {
              step: 2,
              title: 'Submit Application',
              desc: 'Return the completed form with required documents (Birth Certificate, Passport Photos).',
            },
            {
              step: 3,
              title: 'Entrance Exam',
              desc: 'Schedule and sit for the entrance examination (Maths, English, General Paper).',
            },
            {
              step: 4,
              title: 'Interview',
              desc: 'Successful candidates will be invited for an interview with the Principal.',
            },
          ].map((s) => (
            <div
              key={s.step}
              className="flex items-start space-x-4 p-6 bg-white rounded-lg shadow-sm border border-gray-100"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg">
                {s.step}
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  {s.title}
                </h3>
                <p className="text-gray-600 text-sm">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-surface p-8 rounded-xl text-center border border-gray-200">
          <h2 className="font-serif text-2xl font-bold text-primary mb-6">
            Ready to Apply?
          </h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="w-full md:w-auto flex items-center gap-2"
            >
              <Download className="h-4 w-4" /> Download Application Form
            </Button>
            <Button
              size="lg"
              variant="secondary"
              className="w-full md:w-auto"
              asChild
            >
              <Link href="/contact">Contact Admission Office</Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-gray-500">
            * Note: The downloadable form is a placeholder. Please visit the
            school to pick up the official form.
          </p>
        </div>
      </div>
    </div>
  )
}
