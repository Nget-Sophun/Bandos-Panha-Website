import { Landmark, Star, Users, CheckCircle2, GraduationCap, Handshake } from 'lucide-react';

export function GovernmentAndStaff() {
  return (
    <main className="w-full overflow-hidden">
      {/* Internal Page Hero */}
      <section className="relative flex min-h-[440px] sm:min-h-[600px] items-center justify-center overflow-hidden px-5 sm:px-8 py-20 sm:py-28 text-center">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Professional School Setting" 
            className="h-full w-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsQoyJdBNNEGO-itPubI3XwW0ROlie6OFSyhSLZvAIpayk_FtFsgEWU6VkZrX9CLBG9flF67DN4LK-iBm0x4UPkosaEikfYduuSSYH5llGEutZy_n2ThLsbSTwLQKAthP3axv5TpZVCJXgNgaRAz7rMGvA6_da4zbX7zEaH3RSnb9g9SgSHitINVSji43kIM_omJcwq7KWsVZGJ-zdi2fslfjpXPXGb2CLZDODqZbUJS-wllt1ZVeYz7gP58Vu4L_qZiZpG6xMZno"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/55 to-primary/20"></div>
        </div>
        <div className="relative z-10 mx-auto max-w-4xl">
          <h1 className="mb-6 sm:mb-8 font-headline text-4xl sm:text-5xl font-bold leading-tight text-white md:text-7xl">Government & Staff</h1>
          <p className="mx-auto max-w-3xl text-base sm:text-xl font-light leading-relaxed text-white/90">
            Meet the dedicated leaders and educators committed to academic excellence and student character at Bandos Panha.
          </p>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-14 sm:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-start">
            <div>
              <span className="inline-block px-4 py-1.5 bg-secondary-container text-on-secondary-container text-xs font-bold uppercase tracking-widest rounded-full mb-6">Our Commitment</span>
              <h2 className="text-3xl sm:text-4xl font-headline font-bold text-primary mb-8 leading-snug">The Pursuit of Academic and Ethical Leadership</h2>
            </div>
            <div className="space-y-6 text-on-surface-variant leading-loose text-lg">
              <p>Bandos Panha operates under a framework of rigorous professionalism and ethical governance. We believe that the foundation of a great school lies not just in its curriculum, but in the integrity and vision of those who lead it.</p>
              <p>Our commitment to high standards extends from our board of directors to every support staff member, ensuring an environment where academic curiosity thrives alongside character development.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Governance Structure */}
      <section className="py-14 sm:py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl font-headline font-bold text-primary mb-4">Governance Structure</h2>
            <div className="w-16 h-1 bg-secondary mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Governance Cards */}
            <div className="bg-white p-6 sm:p-10 rounded-xl shadow-sm text-center">
              <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                <Landmark className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-headline font-bold mb-3">Board of Directors</h3>
              <p className="text-on-surface-variant text-sm">Strategic oversight and institutional policy formation ensuring long-term educational sustainability.</p>
            </div>
            <div className="bg-white p-6 sm:p-10 rounded-xl shadow-sm text-center border-t-4 border-primary">
              <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                <Star className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-headline font-bold mb-3">Executive Leadership</h3>
              <p className="text-on-surface-variant text-sm">Translating vision into operational excellence and fostering a culture of academic merit.</p>
            </div>
            <div className="bg-white p-6 sm:p-10 rounded-xl shadow-sm text-center">
              <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-headline font-bold mb-3">Academic Senate</h3>
              <p className="text-on-surface-variant text-sm">Maintaining the highest pedagogical standards across our diverse linguistic and cultural programs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Principal Spotlight */}
      <section className="py-14 sm:py-24 bg-surface overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-center">
            <div className="lg:w-1/2 relative">
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-secondary-container opacity-30 rounded-lg"></div>
              <img 
                alt="Dr. Sorn Panha" 
                className="relative z-10 w-full aspect-[4/5] object-cover rounded-xl shadow-xl" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCte9IfD1AIuYgD23QIWvS2CbXFlpTUhndpOwGUOLVbSa5sE2Aj7SqjiB_8DmShUqn1kbZY1paIvaf3zxJdxu-f9FLrKz4S-A0dyViv5r9VpBDXkm4b_7HuHjxjdnrcbP4VVnsA0NpB2Hbu0XsY95bk8fOfJ79RxGi7vhx6looVJaBTHQjSfAl67qhI16yXGT1B3kLlrLlTTdWj2598u8pFDnZwKEB_c5Gf2dGq4k_suad9jxsaBu2zv83aabj9xHVpHdpAxTgOA0"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="lg:w-1/2">
              <span className="text-secondary font-bold tracking-widest text-xs uppercase mb-4 block">School Principal</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-headline font-bold text-primary mb-6">Dr. Sorn Panha</h2>
              <div className="italic text-xl sm:text-2xl text-on-surface/80 leading-relaxed mb-8 font-headline">
                "Our mission is to nurture the intellect while grounding the spirit in the rich values of our heritage. We don't just teach students; we curate the leaders of tomorrow."
              </div>
              <p className="text-on-surface-variant text-lg leading-loose mb-8">
                Dr. Panha brings over 25 years of international educational leadership to Bandos Panha. Under his guidance, the school has achieved multiple accreditation milestones and pioneered the Tri-Lingual Integration framework that sets us apart.
              </p>
              <div className="flex gap-4">
                <div className="w-12 h-[1px] bg-outline-variant self-center"></div>
                <span className="font-bold text-primary">Office of the Principal</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Department Leadership */}
      <section className="py-14 sm:py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl sm:text-3xl font-headline font-bold text-primary mb-10 sm:mb-12">Department Leadership</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {/* Dept Card 1 */}
            <div className="bg-white rounded-xl overflow-hidden group shadow-sm">
              <div className="h-56 sm:h-64 overflow-hidden">
                <img 
                  alt="Head of Khmer Program" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEgz5N6EHSJXvSPJnbCJj-cA1JNhavI7ZWL__NsCCntm6t0lc_5j1O6wlJN_TQD_PCrjuBlllKgrUD1EvCVSBNmx-XSErKaiOx9qLaecEkVht3ypvIfQSrIVUlfhndF9KyE0JWnXBXOD1DNmZJG4QgUtH1tuAtrRd8WsxgcCBHZCFSVWdljejO5eXPsWxrcvfl-hnyWu2g7dXNpKl6dJVtMqOtvkJyY01sanJuMHmVu-TfempgW90xxQRf1n6E4Q2WpeKlIOJmXwg"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-bold text-secondary uppercase mb-1">Khmer Program</p>
                <h4 className="text-lg font-headline font-bold text-primary">Ms. Chantrea Sok</h4>
                <p className="text-sm text-on-surface-variant">Head of Department</p>
              </div>
            </div>
            {/* Dept Card 2 */}
            <div className="bg-white rounded-xl overflow-hidden group shadow-sm">
              <div className="h-56 sm:h-64 overflow-hidden">
                <img 
                  alt="Head of English Program" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVbGkuvfpMxD90nm2Q5lndkpWtytjd3xdlBoXAwP5aMsolq2n1jWuZwHj7wqWevVJ1WRsUpQxKae8ruZoDnzhcnNpbovGlvUwSxsNAC-V1b8SdV5bse_1zyR8M14jYgnXbW55hPFuOruyGHPlem5UJtfyCcEB4_cMY3Su2Timzp49nq0yzqffJIJrklpl3qqFcFHqmiTxeNpdcyUVyMieLc6tHG-oFtWMH0hEkMWwFjecegjSxNq03FGpqSHfeIVSidqoRO85g1B0"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-bold text-secondary uppercase mb-1">English Program</p>
                <h4 className="text-lg font-headline font-bold text-primary">Mr. David Henderson</h4>
                <p className="text-sm text-on-surface-variant">Academic Dean</p>
              </div>
            </div>
            {/* Dept Card 3 */}
            <div className="bg-white rounded-xl overflow-hidden group shadow-sm">
              <div className="h-56 sm:h-64 overflow-hidden">
                <img 
                  alt="Head of Chinese Program" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDl71Da9v6xD-vqFb6RvVwglDiszQiFQXfhfeU_6NMQLEBhlbQOeerAo2B6DeIPXUcO-xgWL_UHgiW0IEI0kgh40dJqXQfSqy0VUdOphuuXZ3M9cD83IJFPAiebDBPRSZuJUXc0ZS0iJqh15fQcS5hd2GMQTcYU5F-y6WN1BaS4jpuYGQHxZyUYa2ky38-Z0MyLOMZ3XDUX5DPayzv4L6jOAWlMcA6afuaC16kJ_Tlkp2TkT9bGKzIncot7r3HwvioQA13mMhyNd4c"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-bold text-secondary uppercase mb-1">Chinese Program</p>
                <h4 className="text-lg font-headline font-bold text-primary">Dr. Li Wei</h4>
                <p className="text-sm text-on-surface-variant">Program Director</p>
              </div>
            </div>
            {/* Dept Card 4 */}
            <div className="bg-white rounded-xl overflow-hidden group shadow-sm">
              <div className="h-56 sm:h-64 overflow-hidden">
                <img 
                  alt="Operations Manager" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGiYp2gzspJAyXuKjC_nOS1nVcVFZ3I49gUA-Sy3WyFkkZ6iJ3pKKx2LEgDbKK3MAGcEWVCKgaD0Xyin5qxTGzcJpTemKp9s70SM6jlRvv0iCRUUB_d3_St9vtrIlUO9N8gQI9yFd1dJCy_pRJbuDGA0TiFbEXnvUbhlwmJCNfW4bMOfPb7xNrGOF1ZcV0anj7QwmjlhFV-xJOAKFb29VELu6Wi-yCnIB3xo0n-sfCNl1XH66KQpVul_2I6xCTv2OAdtTS2_f2cEo"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-bold text-secondary uppercase mb-1">School Operations</p>
                <h4 className="text-lg font-headline font-bold text-primary">Mr. Borin Samreth</h4>
                <p className="text-sm text-on-surface-variant">General Manager</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Staff Grid */}
      <section className="py-14 sm:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 sm:mb-12 gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-headline font-bold text-primary mb-2">Our Teaching Staff</h2>
              <p className="text-on-surface-variant">A collective of 80+ qualified educators from 12 countries.</p>
            </div>
            <div className="flex flex-wrap gap-3 sm:gap-4">
              <button className="px-6 py-2 rounded-full bg-primary text-white text-sm font-semibold">Primary School</button>
              <button className="px-6 py-2 rounded-full border border-outline-variant text-on-surface-variant text-sm font-semibold hover:bg-surface-container-high transition-colors">Secondary School</button>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {/* Mini Staff Card 1 */}
            <div className="text-center group">
              <div className="relative mb-4 overflow-hidden rounded-lg aspect-square">
                <img 
                  alt="Teacher" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuClQljvI0UubOyOOR4nQTd-GaTzFs5kZls1r4bjv9Z93wqYoKcAP6pp4e_VYdBxRTUBTOi2bEOCSG3L4cOn6b96LVFQuQBUn_C5Lr-XRcFFhQ9njgwKgnOMFA3qL-b1tyYrZlzftI33xDQR43KHj14QKUC4vzUWu3Rb8oxJhOUgD7cDMN8o3MBSSQP-bGJbPURy4JDJS2BucJvP9nGiwGtnFhNjMUwLOCS1ZTOg27iJXmr2l10UDIAFxDDO5AKb29JGnbGpaCM4b4c"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h5 className="font-bold text-primary text-sm">Sarah Jenkins</h5>
              <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">Mathematics</p>
            </div>
            {/* Mini Staff Card 2 */}
            <div className="text-center group">
              <div className="relative mb-4 overflow-hidden rounded-lg aspect-square">
                <img 
                  alt="Teacher" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJvlDWL4h54Sf62NBO_bIw29iNUp5s1cH9XrmctcvHvgIHryNgwGSJ84ZQRfyoZf85ZDOZiM9GL_oDGbLN_SAZTHk1qU4LLvurfmFVoKT7LKDuFYSAc7Nj7brY5pDIMu_yPPOo_bMjD21z9lSQM_BxyaqPyXLwfwJh30qEPOMUBeWhE1p-mKdGG2Ib3jiQ8th-Xe6Kl-0XTzwYVmrHA1LebIUu8iD9NKAVwP17NjpoX9FNQ3-QJRjQW6LL5a8jgKAmMgnZejoAexo"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h5 className="font-bold text-primary text-sm">Vannak Leng</h5>
              <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">Physics</p>
            </div>
            {/* Mini Staff Card 3 */}
            <div className="text-center group">
              <div className="relative mb-4 overflow-hidden rounded-lg aspect-square">
                <img 
                  alt="Teacher" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJ03_o7AxzdR0Jw2pUxX-1T8uLDxxYTYcXIcscT8iOINsJlMnyrPY7hgQG0INAIalqUiZUvxs8Olmb3kixVmURIWbQjvQim70eXOVwdHCCAxw2LsgWQLEjgPn78CJtG3rFOykbn9-nLF3M0LAZ4r1Gs68_BOeEbIr9TgJo6XsE28iZnNtI3s-EGdff2jREeJWD7qvF6CeF_0qdrvEY6LjlCjbTaqIWzEufPTKtMSPI5kYbk5L9BFurZnlCsF7QfYQILDyEeEqanII"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h5 className="font-bold text-primary text-sm">Zhang Xiu</h5>
              <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">Mandarin</p>
            </div>
            {/* Mini Staff Card 4 */}
            <div className="text-center group">
              <div className="relative mb-4 overflow-hidden rounded-lg aspect-square">
                <img 
                  alt="Teacher" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8uwhn0NX2bA9IRZ0-7bo9WkzcRowz3C8P2Z42MPX8vMjUg0F6uhicF7Z8lio2GrAktA4AIup6YmcPI2fXslSB7127NOG45VDZqka5V5oCi8JuUBJ_sfpr1m_m1cKabdtOnkce8kzolzeS87-rjs2txCal2mbDs0Mo9RSm6WYjob0wwnG53Z8B6N0p6sNHYzetEGoqPA_SS6SIlOIkDmQC-evNo5_6RGjnfhwrEcwF8cT5daBoGjDEEHQVCEFcQ4vawGDDrn7VBxQ"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h5 className="font-bold text-primary text-sm">Robert Tims</h5>
              <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">English Lit</p>
            </div>
            {/* Mini Staff Card 5 */}
            <div className="text-center group">
              <div className="relative mb-4 overflow-hidden rounded-lg aspect-square">
                <img 
                  alt="Teacher" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9yJ-ZZfrSGom-l5vvtNgT10km80Ja1yWuh8iuz6O7eIKa9mGys_FEbjN6cTCBdqF9keB3wPgpwm0zL-5MMj2Z-uDPiQ5nvrwJrBCvTYkWau9IappAZH5-E0euOu4AQx75agpizClYHQCUy9D3xbpiPcX8TJMM8S8Eck460qUsRUXLsM7jgmGSF67MCA39bACsKH00K3ID-TB3i8Ms18-mMjuqysiLI8pbsdV3lqSu4ny9ga_Ii-AAritDrhXHGj9cvstFqyEtP5A"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h5 className="font-bold text-primary text-sm">Leakhena Phol</h5>
              <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">Biology</p>
            </div>
            {/* Mini Staff Card 6 */}
            <div className="text-center group">
              <div className="relative mb-4 overflow-hidden rounded-lg aspect-square">
                <img 
                  alt="Teacher" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSoFAHHZKjwNjm2oiaDBn46IZHSvtV0k05m_a-Rwtpr7NASnpNRMYrw5LAMVz3IglaTRTJHyhxmNSYWrTyc6yAjtRCkjlJ5640iEmtn9LZXOFc4pwywFoRyULNNAG0AyLCdUfvIDKAW--AiISG66V27hVhtR6Uc-ozB1KGasvRbPLZe2QbFhmgIgyYOeQlRXGSLt15tdoKssWH0zhWXtOCQ9xWC1wSNRi3ezDPEgrSvokEyQiIbjaVy8JbeSqFYFHB9R-I8qS2y30"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h5 className="font-bold text-primary text-sm">Michael Owen</h5>
              <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">Social Studies</p>
            </div>
          </div>
        </div>
      </section>

      {/* Administrative & Support Staff */}
      <section className="py-14 sm:py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white rounded-2xl p-6 sm:p-12 shadow-sm">
            <div className="grid md:grid-cols-3 gap-8 sm:gap-12 items-center">
              <div className="md:col-span-1">
                <h2 className="text-2xl sm:text-3xl font-headline font-bold text-primary mb-6">Administrative & Support Staff</h2>
                <p className="text-on-surface-variant leading-relaxed mb-8">The heartbeat of our campus life, ensuring every student and parent receives the attention they deserve.</p>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3 text-primary font-medium">
                    <CheckCircle2 className="w-5 h-5 text-secondary" />
                    Admissions & Registrar
                  </li>
                  <li className="flex items-center gap-3 text-primary font-medium">
                    <CheckCircle2 className="w-5 h-5 text-secondary" />
                    Student Services
                  </li>
                  <li className="flex items-center gap-3 text-primary font-medium">
                    <CheckCircle2 className="w-5 h-5 text-secondary" />
                    Finance & HR
                  </li>
                </ul>
              </div>
              <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-surface p-6 rounded-lg">
                  <h4 className="font-bold mb-1">Dara Chhim</h4>
                  <p className="text-xs text-on-surface-variant mb-3">Registrar Manager</p>
                  <a className="text-primary text-xs font-bold hover:underline" href="/contact">Contact</a>
                </div>
                <div className="bg-surface p-6 rounded-lg">
                  <h4 className="font-bold mb-1">Linda Sorn</h4>
                  <p className="text-xs text-on-surface-variant mb-3">Admissions Officer</p>
                  <a className="text-primary text-xs font-bold hover:underline" href="/contact">Contact</a>
                </div>
                <div className="bg-surface p-6 rounded-lg">
                  <h4 className="font-bold mb-1">Vicheka Roeun</h4>
                  <p className="text-xs text-on-surface-variant mb-3">Student Counselor</p>
                  <a className="text-primary text-xs font-bold hover:underline" href="/contact">Contact</a>
                </div>
                <div className="bg-surface p-6 rounded-lg">
                  <h4 className="font-bold mb-1">Sreyneang Kim</h4>
                  <p className="text-xs text-on-surface-variant mb-3">Human Resources</p>
                  <a className="text-primary text-xs font-bold hover:underline" href="/contact">Contact</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Culture & Professionalism */}
      <section className="py-14 sm:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-10 sm:gap-16 lg:gap-24 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl sm:text-4xl font-headline font-bold text-primary mb-8 leading-tight">A Culture of Continuous Excellence</h2>
              <div className="space-y-10">
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/5 text-primary flex items-center justify-center rounded-lg">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-headline font-bold mb-2">Professional Development</h4>
                    <p className="text-on-surface-variant leading-relaxed">We invest in our staff through monthly pedagogical workshops and international certification sponsorships.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/5 text-primary flex items-center justify-center rounded-lg">
                    <Handshake className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-headline font-bold mb-2">Ethical Integrity</h4>
                    <p className="text-on-surface-variant leading-relaxed">Our Code of Conduct is the bedrock of our campus, ensuring a safe, respectful, and transparent environment.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl relative">
                <img 
                  alt="Staff Collaboration" 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1LvFudBmYVjkj0Io9cjqiSq0YMSGdlNi0yUE2FSPWjrMN1F7TtiFIHYP1dFfH7Qe7feiQ0_spKrH6iA1Q7JIevl0pxMhBrQwWwkTnpo_Fl44Xo36ed8YbSRXAgSH32Bj7h1pBeaoESL9mi_6BR8uq-N7dUROaKJIXpodNM7GMAvIe2LzFpkoy2Flrl250Bx74xiywwIfyMHXiY7CVtmTUPCOUFQnwmP0_PzkqfhIflb5HgZyY32kBgbO29bOH9sQg5uoDNbhBORA"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
