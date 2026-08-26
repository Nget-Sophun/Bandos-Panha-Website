import { Shield, BookOpen, Verified, Gavel, Users, FileText, Download } from 'lucide-react';

export function PoliciesAndTerms() {
  return (
    <main className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-28 pb-16 sm:py-24 bg-surface-container-low overflow-hidden">
        <div className="max-w-screen-xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-headline font-bold text-primary mb-6 sm:mb-8 leading-tight">
              Policies & Terms of Condition
            </h1>
            <p className="text-base sm:text-xl font-body text-on-surface-variant leading-relaxed">
              Upholding the highest standards of institutional transparency, student welfare, and academic excellence through clearly defined governance and ethical frameworks.
            </p>
          </div>
        </div>
        <div className="absolute right-0 top-0 w-1/3 h-full opacity-10">
          <div className="w-full h-full bg-gradient-to-l from-primary to-transparent"></div>
        </div>
      </section>

      {/* Intro Text Section */}
      <section className="py-14 sm:py-20 bg-surface">
        <div className="max-w-screen-xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-4xl">
              <h2 className="text-3xl font-headline font-bold text-primary mb-6">Our Commitment to Standards</h2>
              <p className="text-lg text-on-surface-variant leading-relaxed mb-8">
                At Bandos Panha, we believe that a structured and transparent environment is fundamental to the growth of our students and the integrity of our staff. Our policies are designed to ensure every member of our academic community is treated with dignity and fairness, fostering a professional atmosphere conducive to excellence.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 px-4 py-2 bg-surface-container-high rounded-lg text-sm font-semibold text-primary">
                  <Verified className="w-5 h-5" />
                  Quality Assurance
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-surface-container-high rounded-lg text-sm font-semibold text-primary">
                  <Gavel className="w-5 h-5" />
                  Legal Compliance
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-surface-container-high rounded-lg text-sm font-semibold text-primary">
                  <Users className="w-5 h-5" />
                  Inclusive Community
                </div>
              </div>
          </div>
        </div>
      </section>

      {/* Featured Highlights (Bento Style) */}
      <section className="py-14 sm:py-20 bg-surface-container-low">
        <div className="max-w-screen-xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Highlight 1 */}
            <div className="md:col-span-2 bg-primary rounded-2xl p-6 sm:p-10 flex flex-col justify-between overflow-hidden relative group min-h-[320px]">
              <div className="relative z-10">
                <Shield className="text-secondary-container w-12 h-12 mb-6 fill-secondary-container/20" />
                <h3 className="text-2xl sm:text-3xl font-headline font-bold text-white mb-4">Student Safety First</h3>
                <p className="text-white/80 text-lg max-w-lg">
                  We prioritize a safe, secure, and supportive environment for all learners. Our comprehensive safety protocols are reviewed annually by international safety experts.
                </p>
              </div>
              <img 
                alt="School Hallway" 
                className="absolute right-0 bottom-0 w-64 h-64 object-cover opacity-20 transform translate-x-10 translate-y-10 group-hover:scale-110 transition-transform duration-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAV59ZNXsOWWnWJr7WYejJ10jNJaxpaZMWoTstFWeppS70mQ547lMDT10cPLTfn4yc5hE_3ZuFO63I7NHF4Ss8PQuxux9XkwVcD0ISwLzOjQLVyPcMQiCoFg1mfFPLG-vuhJBUTWf0HKAV6ZI10cHYgDUDEiMv6AkaC8f6lwIaNSzpJt9sJJLOkyssCpGFkUAa-QhPczfv84GGth-Xs23XpAdqQ8f_4vYZzYreJwgAGX39FS-9zb6MXqoz6CNuDbBv3ECSWOUoLyas"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Highlight 2 */}
            <div className="bg-secondary-container rounded-2xl p-6 sm:p-10 flex flex-col justify-center text-center">
              <BookOpen className="text-on-secondary-container w-12 h-12 mb-6 mx-auto" />
              <h3 className="text-2xl font-headline font-bold text-on-secondary-container mb-4">Academic Integrity</h3>
              <p className="text-on-secondary-container/80 font-medium">
                Upholding the values of honesty and ethical scholarship in every assignment and examination.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Policy Content */}
      <section className="py-14 sm:py-24 bg-surface" id="general">
        <div className="max-w-screen-xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="space-y-16 sm:space-y-24">
            {/* Section: General Terms */}
            <div className="grid md:grid-cols-12 gap-8 md:gap-12">
              <div className="md:col-span-4">
                <h2 className="text-3xl sm:text-4xl font-headline font-bold text-primary leading-tight md:sticky md:top-32">
                  01. General Terms of Enrollment
                </h2>
              </div>
              <div className="md:col-span-8 space-y-12">
                <div className="prose prose-lg text-on-surface-variant max-w-none">
                  <h4 className="text-2xl font-headline font-bold text-on-surface mb-4">1.1 Eligibility and Application</h4>
                  <p className="mb-6 leading-relaxed">
                    Admission to Bandos Panha is based on academic merit and character assessment. All applicants must provide authentic documentation. Any falsification of records will lead to immediate disqualification or expulsion without refund.
                  </p>
                  <h4 className="text-2xl font-headline font-bold text-on-surface mb-4">1.2 Financial Obligations</h4>
                  <p className="mb-6 leading-relaxed">
                    Tuition fees are payable in advance of each semester. Late payments may incur administrative charges. The school reserves the right to suspend educational services if financial obligations are not met within the stipulated grace period.
                  </p>
                  <div className="p-6 bg-surface-container-low rounded-xl border-l-4 border-secondary">
                    <p className="italic text-sm font-medium text-on-surface">
                      Note: Detailed breakdown of current tuition fees is available in the Tuition Fee section of the portal.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Section: Academic Policies */}
            <div className="grid md:grid-cols-12 gap-8 md:gap-12 pt-16 sm:pt-24 border-t border-surface-container-high" id="academic">
              <div className="md:col-span-4">
                <h2 className="text-3xl sm:text-4xl font-headline font-bold text-primary leading-tight md:sticky md:top-32">
                  02. Academic Performance
                </h2>
              </div>
              <div className="md:col-span-8 space-y-8">
                <div className="bg-white p-8 rounded-xl group hover:shadow-md transition-shadow border border-outline-variant/20">
                  <h4 className="text-xl font-headline font-bold mb-4 flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">A</span>
                    Grading Standards
                  </h4>
                  <p className="text-on-surface-variant leading-relaxed">
                    Our grading system follows international benchmarks. Students must maintain a minimum GPA of 2.5 to remain in good academic standing. Periodic assessments are mandatory and cannot be waived.
                  </p>
                </div>
                <div className="bg-white p-8 rounded-xl group hover:shadow-md transition-shadow border border-outline-variant/20">
                  <h4 className="text-xl font-headline font-bold mb-4 flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">B</span>
                    Attendance Requirements
                  </h4>
                  <p className="text-on-surface-variant leading-relaxed">
                    A minimum attendance of 85% is required for all courses. Absences due to medical reasons must be substantiated with valid certification from a recognized healthcare provider.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Downloadables Section */}
      <section className="py-14 sm:py-20 bg-surface-container-highest">
        <div className="max-w-screen-xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl font-headline font-bold text-primary mb-4">Official Documentation</h2>
            <p className="text-on-surface-variant">Download complete versions of our institutional governing documents.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-xl flex items-center gap-6 group hover:translate-y-[-4px] transition-all shadow-sm">
              <div className="w-16 h-16 rounded-lg bg-error-container text-error flex items-center justify-center">
                <FileText className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-bold text-primary">Student Handbook 2024</h4>
                <p className="text-sm text-on-surface-variant">PDF • 4.2 MB • Updated Jan 2024</p>
              </div>
              <button className="text-primary hover:text-secondary transition-colors">
                <Download className="w-6 h-6" />
              </button>
            </div>
            <div className="bg-white p-8 rounded-xl flex items-center gap-6 group hover:translate-y-[-4px] transition-all shadow-sm">
              <div className="w-16 h-16 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center">
                <FileText className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-bold text-primary">School Charter</h4>
                <p className="text-sm text-on-surface-variant">PDF • 1.8 MB • Version 2.1</p>
              </div>
              <button className="text-primary hover:text-secondary transition-colors">
                <Download className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
