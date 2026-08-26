import { Trophy, Award, Medal, BookOpen, Globe, Activity, Gavel, GraduationCap, Star, CheckCircle2 } from 'lucide-react';

export function AwardAndCertification() {
  return (
    <main className="w-full overflow-hidden">
      {/* Internal Page Hero */}
      <section className="relative w-full pt-28 pb-16 sm:py-24 md:py-32 px-6 flex flex-col items-center justify-center text-center overflow-hidden bg-surface-container-low">
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none bg-cover bg-center" 
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDMdb8UhPeWQt13ftr5li3fKhJyjGReN_p-2_cOFRgpcJcboUlG1nM5X2bXhucZvwaE2DwfwGjaz8FN1BIgO0g31QKiCbN-Wb4oAF2ecTyYrD3SvQNtTHhMXY4Yxu7w7KHFVZ3MHRNNzd_JMcJTM2L0SNGRJzHj1ldZ6p6Ceqw5gTZd2GALqS7KM3Z8rlk1tMP2rJOkfr6JN8aPLBzPzZtzm8pilJtDrdQlPYe_tARBLKgKiGxgRJzCrLkULcmIbzJU0mdiHaoi-Fs')" }}
        ></div>
        <div className="relative z-10 max-w-4xl flex flex-col items-center gap-6">
          <h1 className="font-headline text-4xl sm:text-5xl md:text-7xl font-bold text-primary leading-tight">Award & Certification</h1>
          <p className="font-body text-lg md:text-xl text-on-surface-variant max-w-2xl mt-4 leading-relaxed">
            A legacy of academic brilliance, recognized nationwide. Discover the milestones that define our commitment to shaping future leaders.
          </p>
        </div>
      </section>

      {/* Introductory Credibility Section */}
      <section className="py-14 sm:py-24 px-6 md:px-12 lg:px-24 bg-surface">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8 lg:gap-16 items-center">
          <div className="flex-1 space-y-6">
            <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-bold text-primary">Commitment to Quality Education</h2>
            <p className="font-body text-on-surface-variant leading-relaxed text-lg">
              Across our 9 campuses, Bandos Panha upholds unwavering standards of academic excellence. Our certifications are not just plaques; they are testaments to our continuous pursuit of educational innovation and integrity.
            </p>
            <div className="pt-6 grid grid-cols-2 gap-8">
              <div className="border-l-2 border-secondary pl-4">
                <h3 className="font-headline text-4xl font-bold text-primary mb-1">9</h3>
                <p className="text-xs text-on-surface-variant uppercase tracking-wider font-bold">Campuses</p>
              </div>
              <div className="border-l-2 border-secondary pl-4">
                <h3 className="font-headline text-4xl font-bold text-primary mb-1">25+</h3>
                <p className="text-xs text-on-surface-variant uppercase tracking-wider font-bold">Years of Excellence</p>
              </div>
            </div>
          </div>
          <div className="flex-1 w-full relative">
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-high shadow-lg">
              <img 
                alt="Campus Building" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9Wyb-V7LkkHKGBTXAkughiTw7r7cYd3KJsnOwXVe3t8_8RkO_PdCuVpD6oOZWyYul_wrb8DJ9C9Ooj22U91Kk1zkmCxgWdxLs_qcH5coJflybuVkmps3C1Z9oeeCxJlt8GwfM_xu1yp4d1-wPAz6Z56DA68zsAYZu0Lz-t4mtOu04fKV7v2f-fB9GJdL3tiNuOkb7e6aFlcaDADFv6lFcz_v2oZ-W7cQ8f_I1ZRtAEBjj4vc50xBemem_sHiv-YnwBb2mJVB4Ctk"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Recognitions */}
      <section className="py-14 sm:py-24 px-6 md:px-12 lg:px-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="font-headline text-3xl md:text-5xl font-bold text-primary mb-4">Featured Recognitions</h2>
            <p className="font-body text-on-surface-variant text-lg max-w-2xl mx-auto">Highlighting our most prestigious institutional awards and state-level accolades.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Card 1 */}
            <div className="group relative rounded-xl overflow-hidden bg-surface-container-lowest aspect-video flex items-end">
              <img 
                alt="Award Ceremony" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFSpll4L1HYIebZUOo-Tmz0EDYDHYORbyjp1-vjc20J35qmNdr9WzRsTFCJC5WxiRiPb5K7a3mqE38Eroooy7-alSsHOPn8UrwMEzivR5rOEepz0m5q__kW2AD2TDCXwVvReDL-dW2qUs5wgG9BzrMyqdHgPZsJWOiD3EED9AaHe1AV0r9fGl5Grax8JFbjjInD0eCiizz03JULlQ0ZyOTMOAD_fQP8fmuW8IXpWgB5GlkZs5F917eKqQIGBAEoKFNKr_k-mVG4FA"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-on-surface/90 via-on-surface/40 to-transparent"></div>
              <div className="relative z-10 p-8 w-full">
                <span className="inline-block px-3 py-1 bg-secondary-container text-on-secondary-container text-xs font-bold rounded-full mb-3">Institutional Award</span>
                <h3 className="font-headline text-2xl font-bold text-white mb-2">National School of Excellence Award</h3>
                <p className="font-body text-white/70 text-sm max-w-md line-clamp-2">Awarded for outstanding contribution to the nation's educational development and academic rigor.</p>
              </div>
            </div>
            {/* Card 2 */}
            <div className="group relative rounded-xl overflow-hidden bg-surface-container-lowest aspect-video flex items-end">
              <img 
                alt="Academic Achievement" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSwcPZracPX7V0w_BpKwKP2miLErWxRY5gMVd9tLIA2tvZNRVMir45HRL-TF0RhPQb7kexdPUrtcFu9C_uBi67303D2S343akaDKqklSyhJxUHReD456h3qj5c_9F4GmZcZHdOKQW2uQCpnPNOFyJK6xjrwMIF7f5rvIOMHabDV6xuCK4pr3wMnMp1BcfNaAIL9kkRTVo5kUApq_7yxOSUt5v6nHCatwSmshKx2OUYppkCdlBVM0bXp0SUiTxVpz8iWHrj_rDRobE"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-on-surface/90 via-on-surface/40 to-transparent"></div>
              <div className="relative z-10 p-8 w-full">
                <span className="inline-block px-3 py-1 bg-secondary-container text-on-secondary-container text-xs font-bold rounded-full mb-3">State Level Recognition</span>
                <h3 className="font-headline text-2xl font-bold text-white mb-2">Top Tier Academic Achievement</h3>
                <p className="font-body text-white/70 text-sm max-w-md line-clamp-2">Recognized by the Ministry for consistently producing top-ranking students in national examinations.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Award Categories Grid */}
      <section className="py-14 sm:py-24 px-6 md:px-12 lg:px-24 bg-surface">
        <div className="max-w-7xl mx-auto space-y-10 sm:space-y-16">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-outline-variant pb-6 gap-6">
            <div>
              <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-2">Pillars of Excellence</h2>
              <p className="font-body text-on-surface-variant text-lg">Celebrating diverse achievements across key developmental areas.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Category 1 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-outline-variant/30 transition-transform hover:-translate-y-1 duration-300">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6">
                <BookOpen className="w-8 h-8" />
              </div>
              <h3 className="font-headline text-xl font-bold text-on-surface mb-3">Academic Rigor</h3>
              <p className="font-body text-on-surface-variant text-sm leading-relaxed mb-6">
                Consistently ranking among the top institutions for student performance in regional and national academic Olympiads.
              </p>
              <ul className="space-y-3 font-body text-sm text-on-surface">
                <li className="flex items-start gap-2">
                  <Star className="text-secondary w-4 h-4 mt-0.5 fill-secondary" />
                  Gold Medal, National Math Olympiad
                </li>
                <li className="flex items-start gap-2">
                  <Star className="text-secondary w-4 h-4 mt-0.5 fill-secondary" />
                  Best Science Fair Project Award
                </li>
              </ul>
            </div>
            {/* Category 2 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-outline-variant/30 transition-transform hover:-translate-y-1 duration-300">
              <div className="w-14 h-14 rounded-full bg-secondary-container/30 flex items-center justify-center text-secondary mb-6">
                <Globe className="w-8 h-8" />
              </div>
              <h3 className="font-headline text-xl font-bold text-on-surface mb-3">Cultural Heritage</h3>
              <p className="font-body text-on-surface-variant text-sm leading-relaxed mb-6">
                Preserving and promoting traditional arts, music, and cultural practices through award-winning performances.
              </p>
              <ul className="space-y-3 font-body text-sm text-on-surface">
                <li className="flex items-start gap-2">
                  <Star className="text-secondary w-4 h-4 mt-0.5 fill-secondary" />
                  1st Place, National Traditional Dance
                </li>
                <li className="flex items-start gap-2">
                  <Star className="text-secondary w-4 h-4 mt-0.5 fill-secondary" />
                  Khmer Literature Excellence Prize
                </li>
              </ul>
            </div>
            {/* Category 3 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-outline-variant/30 transition-transform hover:-translate-y-1 duration-300">
              <div className="w-14 h-14 rounded-full bg-tertiary/10 flex items-center justify-center text-tertiary mb-6">
                <Activity className="w-8 h-8" />
              </div>
              <h3 className="font-headline text-xl font-bold text-on-surface mb-3">Sports Excellence</h3>
              <p className="font-body text-on-surface-variant text-sm leading-relaxed mb-6">
                Fostering physical wellness and team spirit through highly competitive and decorated athletic programs.
              </p>
              <ul className="space-y-3 font-body text-sm text-on-surface">
                <li className="flex items-start gap-2">
                  <Star className="text-secondary w-4 h-4 mt-0.5 fill-secondary" />
                  Regional Basketball Champions
                </li>
                <li className="flex items-start gap-2">
                  <Star className="text-secondary w-4 h-4 mt-0.5 fill-secondary" />
                  Gold in Inter-School Athletics
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-14 sm:py-20 px-6 md:px-12 lg:px-24 bg-surface-container-low border-y border-outline-variant/30">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="font-headline text-2xl sm:text-3xl font-bold text-primary mb-10 sm:mb-12">Official Certifications & Compliance</h2>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24">
            <div className="flex flex-col items-center gap-4">
              <div className="w-24 h-24 bg-white rounded-full shadow-md flex items-center justify-center border border-outline-variant/20">
                <Gavel className="w-10 h-10 text-primary" />
              </div>
              <p className="text-sm font-bold text-on-surface max-w-[150px]">Ministry of Education Recognized</p>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="w-24 h-24 bg-white rounded-full shadow-md flex items-center justify-center border border-outline-variant/20">
                <Award className="w-10 h-10 text-secondary" />
              </div>
              <p className="text-sm font-bold text-on-surface max-w-[150px]">ISO 9001:2015 Certified</p>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="w-24 h-24 bg-white rounded-full shadow-md flex items-center justify-center border border-outline-variant/20">
                <Medal className="w-10 h-10 text-tertiary" />
              </div>
              <p className="text-sm font-bold text-on-surface max-w-[150px]">International Academic Standards</p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-14 sm:py-24 px-6 md:px-12 lg:px-24 bg-surface">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-12 sm:mb-16 text-center">Legacy of Milestones</h2>
          <div className="relative pl-6 md:pl-0">
            {/* Central Line for Desktop */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-outline-variant transform -translate-x-1/2"></div>
            {/* Left Line for Mobile */}
            <div className="md:hidden absolute left-6 top-0 bottom-0 w-px bg-outline-variant"></div>
            <div className="space-y-12">
              {/* Timeline Item 1 */}
              <div className="relative flex flex-col md:flex-row items-center md:justify-between w-full">
                <div className="md:w-5/12 flex justify-start md:justify-end pr-0 md:pr-8 pl-8 md:pl-0 w-full">
                  <div className="text-left md:text-right">
                    <h3 className="font-headline text-xl font-bold text-on-surface">Establishment & Early Vision</h3>
                    <p className="font-body text-sm text-on-surface-variant mt-2">Founded with a core mission to provide exceptional education, setting the standard for rigorous academic curriculums.</p>
                  </div>
                </div>
                <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-secondary border-4 border-white shadow-sm transform -translate-x-[7px] md:-translate-x-1/2 mt-1 md:mt-0"></div>
                <div className="md:w-5/12 pl-8 md:pl-8 w-full mt-2 md:mt-0">
                  <span className="font-headline text-2xl font-bold text-primary">1998</span>
                </div>
              </div>
              {/* Timeline Item 2 */}
              <div className="relative flex flex-col md:flex-row-reverse items-center md:justify-between w-full">
                <div className="md:w-5/12 flex justify-start pl-8 md:pl-8 w-full">
                  <div className="text-left">
                    <h3 className="font-headline text-xl font-bold text-on-surface">First National Recognition</h3>
                    <p className="font-body text-sm text-on-surface-variant mt-2">Awarded the 'Model School' status by the Ministry of Education, validating our foundational methods.</p>
                  </div>
                </div>
                <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-white shadow-sm transform -translate-x-[7px] md:-translate-x-1/2 mt-1 md:mt-0"></div>
                <div className="md:w-5/12 pr-0 md:pr-8 pl-8 md:pl-0 w-full mt-2 md:mt-0 flex justify-start md:justify-end">
                  <span className="font-headline text-2xl font-bold text-primary">2005</span>
                </div>
              </div>
              {/* Timeline Item 3 */}
              <div className="relative flex flex-col md:flex-row items-center md:justify-between w-full">
                <div className="md:w-5/12 flex justify-start md:justify-end pr-0 md:pr-8 pl-8 md:pl-0 w-full">
                  <div className="text-left md:text-right">
                    <h3 className="font-headline text-xl font-bold text-on-surface">Campus Expansion</h3>
                    <p className="font-body text-sm text-on-surface-variant mt-2">Opened our 5th campus, extending our reach and bringing quality education to broader communities.</p>
                  </div>
                </div>
                <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-secondary border-4 border-white shadow-sm transform -translate-x-[7px] md:-translate-x-1/2 mt-1 md:mt-0"></div>
                <div className="md:w-5/12 pl-8 md:pl-8 w-full mt-2 md:mt-0">
                  <span className="font-headline text-2xl font-bold text-primary">2012</span>
                </div>
              </div>
              {/* Timeline Item 4 */}
              <div className="relative flex flex-col md:flex-row-reverse items-center md:justify-between w-full">
                <div className="md:w-5/12 flex justify-start pl-8 md:pl-8 w-full">
                  <div className="text-left">
                    <h3 className="font-headline text-xl font-bold text-on-surface">ISO Certification Achieved</h3>
                    <p className="font-body text-sm text-on-surface-variant mt-2">Formalized our operational excellence by achieving international standards in educational management.</p>
                  </div>
                </div>
                <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-white shadow-sm transform -translate-x-[7px] md:-translate-x-1/2 mt-1 md:mt-0"></div>
                <div className="md:w-5/12 pr-0 md:pr-8 pl-8 md:pl-0 w-full mt-2 md:mt-0 flex justify-start md:justify-end">
                  <span className="font-headline text-2xl font-bold text-primary">2018</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-14 sm:py-24 px-6 md:px-12 lg:px-24 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-headline text-2xl md:text-3xl font-bold text-on-surface mb-10 text-center">Moments of Pride</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            <div className="aspect-square bg-surface-variant rounded-lg overflow-hidden">
              <img 
                alt="Students with medals" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFZRFhtONd49WfJzvzS3og-FYvG3aPXNBj9c9_CKUxkjPuJ_WQsbJ5N_ZVUpNLrSDWbAwV8mi26Lt06iW0TkgBmZ18A93-nSg8sboEUDFUoAmen5OCJyhh1VunmN4VDp3XoOEqTaN4XZCYUQXMWlz0miTKXVFrXKj6DKYKN_zmotMDSMy6agb9baxtHXdko0ps89RVf4p10Kv0Lh-QKL0aU_vwi4bNGNNFEnuIgEqsXIZtFDKiU4u48LfDCN_p5V2jgI1kHSqWM1I"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="aspect-square bg-surface-variant rounded-lg overflow-hidden">
              <img 
                alt="Certificate display" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgFdjZkrqybKL4X41j0UhMGHQVh5Ij0mtG3-GUTS4Br0pame1gBzLc5G9RE3lJ8BGnqTEdodXdyq_70NSsP80t34u5DPDLCXEmarOKySXl33EuS7xs7dzjI11VyLhns-l41wlng9GXR2rViDUYdhSUwUJyVucwumsfydFjuE4Y4e2n9YxXXMxvivfCDSzLvsVvv7ipIlh550scDz8BjNXGUFOMdh0gtgw3wRvmIqXGpAwUPI8xpPkEbg67_8wwIioaB9m7tYG9VzE"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="aspect-square bg-surface-variant rounded-lg overflow-hidden md:col-span-2">
              <img 
                alt="Graduation Ceremony" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuArNWTNfBPlXmYKeVlJR5dZ1FqHzSxFhmK0xkzEsTWKfahowQizwoGGWV25I4rQ3AxDmUH8Z4anxBr4D57IMQHijvmIfRvUP3GJcfCfXkq8cCHZhS_t3Kg4rC88MjwDzIivXFmqYluoqNirLM2A8qgbNIufCDy7OLiNyRtdw6G0bsHUrbbOKdZx1ZX2_lxPhwwqujrbjVmeQ01scKvBWvEjS7VMktVSO6F6j2GnN9eYu0gPk2kw5_d1-MY3ek8qEXUqUJYjr7LD2ZM"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Statement & CTA */}
      <section className="py-14 sm:py-24 px-6 md:px-12 lg:px-24 bg-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/3 -translate-y-1/4">
          <Trophy className="w-[300px] h-[300px] text-white" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="font-headline text-3xl md:text-5xl font-bold text-white mb-6">Our Promise of Integrity</h2>
          <p className="font-body text-white/80 text-lg mb-10 sm:mb-12 max-w-2xl mx-auto leading-relaxed">
            Every award we receive is a reflection of the hard work of our students, the dedication of our faculty, and our unwavering commitment to educational standards. We invite you to be part of this legacy.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-secondary-container text-on-secondary-container rounded font-bold text-base px-8 py-3.5 transition-transform hover:scale-105">
              Start Admission
            </button>
            <button className="bg-transparent border border-white/40 text-white rounded font-bold text-base px-8 py-3.5 transition-colors hover:bg-white/10">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
