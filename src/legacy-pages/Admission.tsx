'use client';

import { motion } from 'motion/react';
import { 
  ArrowRight, 
  MessageSquare, 
  Users, 
  FileEdit, 
  FileSearch, 
  ClipboardCheck, 
  GraduationCap,
  Languages,
  Globe,
  CheckCircle2,
  MapPin,
  ChevronDown,
  PhoneCall,
  Mail,
  CalendarDays,
  ArrowUpRight,
  ArrowLeft
} from 'lucide-react';
import Link from 'next/link';

const admissionSteps = [
  {
    number: 1,
    title: 'Inquiry',
    description: 'Submit an online inquiry or visit any of our 9 campuses.',
    icon: <MessageSquare className="w-8 h-8" />
  },
  {
    number: 2,
    title: 'Consultation',
    description: 'Meet our academic advisors to discuss educational goals.',
    icon: <Users className="w-8 h-8" />
  },
  {
    number: 3,
    title: 'Application',
    description: 'Complete the digital enrollment forms and submit records.',
    icon: <FileEdit className="w-8 h-8" />
  },
  {
    number: 4,
    title: 'Review',
    description: 'Our committee reviews academic history and documents.',
    icon: <FileSearch className="w-8 h-8" />
  },
  {
    number: 5,
    title: 'Assessment',
    description: 'Placement testing to ensure the best fit for the student.',
    icon: <ClipboardCheck className="w-8 h-8" />
  },
  {
    number: 6,
    title: 'Enrollment',
    description: 'Secure your placement and join the Bandos Panha family.',
    icon: <GraduationCap className="w-8 h-8" />
  }
];

const programCurations = [
  {
    title: 'Khmer General Education',
    description: 'Comprehensive national curriculum enhanced with modern pedagogy and digital literacy.',
    icon: <Languages className="w-8 h-8" />,
    link: '/programs/khmer-general-education'
  },
  {
    title: 'English Program',
    description: 'Global standard curriculum focusing on English proficiency, critical thinking, and leadership.',
    icon: <Globe className="w-8 h-8" />,
    link: '/programs/english-general-education'
  },
  {
    title: 'Chinese Education',
    description: 'Specialized trilingual track bridging cultural excellence with academic achievement.',
    icon: <Languages className="w-8 h-8" />,
    link: '/programs/chinese-general-education'
  }
];

const eligibilityGrades = [
  { title: 'Preschool & Kindergarten', age: 'Ages 2 - 5', color: 'border-secondary' },
  { title: 'Primary School', age: 'Grades 1 - 6', color: 'border-primary' },
  { title: 'Lower Secondary', age: 'Grades 7 - 9', color: 'border-primary' },
  { title: 'Upper Secondary', age: 'Grades 10 - 12', color: 'border-primary' }
];

const requiredDocs = [
  { title: 'Student Passport/ID Photos', desc: '4 recent color photos (4x6 format).' },
  { title: 'Birth Certificate or Passport', desc: 'Original and photocopy for verification.' },
  { title: 'Previous School Records', desc: 'Academic transcripts for the last 2 years.' },
  { title: 'Medical Records', desc: 'Up-to-date immunization and health forms.' }
];

const campuses = [
  {
    name: 'Phnom Penh Thmey',
    location: 'Sangkat Phnom Penh Thmey, Sen Sok',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_3ck55Wqi1nRmojO0E7DJY_LeUqJp3M8_b_q5kX32VOScsk8T71tJJacoLk73aJDSEaY6XB-lgLMa4vIXPq00rFHKTIfbhEjYA01yMUXiNwlvMbo5CvxUudwROYse8I9nbtiPzdEF5idrx-Z6j_AQXLLQz_6l84hEwfXUWyf39H61-YPlHll4WgMfvcMkPdgggrXvw4cX2fCMCTrGzcBFxUcD1Xv6R7FGmvm9aAEsE3dx3QbNagQxCDBZLTSIOC4yNptQiGxIDoI',
    tag: 'Main Campus'
  },
  {
    name: 'Tuol Kork Campus',
    location: 'St. 289, Khan Tuol Kork',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCkF-irJyXhrOPYrKuhvuJufwOq9mEPVNlnYEFVr3ITIVml-FAK3aHtSANjwtv-mRbkUzEQAyzjn1fhcJY4GVeVVFH_iSsyemWOEGT1jBjJIf6coukuUWhENtPkQflldTPlizlHSzSp96C93KWobrJkiSuIAnhaZCBqksnYDBJJf6egokbclbuV_hk-Xyo5vn6NnNCEgZDkWEyMcjyzcusxVhAaU3gAwqaU1xjdOtgidY8HWG8KnkMkiVhRr42BjXnOkfDj6kZ47GA'
  },
  {
    name: 'Chbar Ampov',
    location: 'NR 1, Khan Chbar Ampov',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6oKzZ5lgQMiuDsOF67Dc0FkIUmJKroqvG-xCLstslNW7STfpkq3Y2urcNH57KqSzmgfu2BYWg2YNmY-wRdt6mk6lLkzjv5lK_U17Sex1rEDAbQu4XRjQomg5ihU2PviH1cFXn2HUWCJae-6YkrThh1Mvv2G-sgCjMkX19x2wCe7jwBRmf9XARY4Cv2cuBUco4OxSreggF-8ErtGrTMoKcdZYCZbgS8RF4eYeTZ8TKb3H6IX6eQofO1ghgmql7TRkQCB2ZHl-eUcg'
  }
];

const faqs = [
  { question: 'What are the school hours?', answer: 'Our primary and secondary school hours are from 7:30 AM to 4:30 PM. Kindergarten hours may vary slightly by program selection.' },
  { question: 'Is school transportation available?', answer: 'Yes, we offer secure door-to-door transportation services for all campuses across Phnom Penh.' },
  { question: 'Are scholarships available?', answer: 'Bandos Panha offers merit-based and need-based scholarships for high-performing students in our Upper Secondary programs.' }
];

const enrollmentCalendar = [
  { month: 'Aug', day: '15', title: 'Main Enrollment Phase', desc: 'Open for Academic Year 2024-25 admissions across all grades.' },
  { month: 'Sep', day: '01', title: 'Orientation Week', desc: 'Mandatory orientation sessions for new parents and students.' },
  { month: 'Oct', day: '10', title: 'Mid-Term Intake', desc: 'Applications for second quarter transfer students open.' }
];

export function Admission() {
  return (
    <main className="w-full">
      {/* Hero Section */}
      <header className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCeWMxZ_O5AaAA0M3fh9cKcwVsqY3ieBdoxj-BusYGVHzO9I8F4WLmLd8zAIBLiElSEdd3TjtbIFziE0V19Jy-1TY_oel7nohHNEXA5pK6FlFk6evSe1hblsKWUwhZfvArjAjlId2tGMIh5FI36PEtBxFt8howj1S8xu7Rx_KWg6506v3FA67uUwbIFYPMOyhWObBNIo5KZnQk2ozxl3rkQ6bY-BT4T8aaa8dIpU1U6Cislp8FajteyFC0iufRyN2Fq_zAX8-POR8Y"
            alt="School Building"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-primary/40 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
        </div>
        <div className="relative z-10 text-center max-w-4xl px-6">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-secondary-container font-bold tracking-[0.3em] uppercase text-sm mb-6 block"
          >
            Legacy of Excellence
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-headline text-5xl md:text-7xl text-white font-bold mb-8 tracking-tight"
          >
            Admission
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/90 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto"
          >
            Begin a transformative educational journey designed to empower the next generation of Cambodian leaders and innovators.
          </motion.p>
        </div>
      </header>

      {/* Admission Overview */}
      <section className="py-24 bg-surface">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] group shadow-2xl">
              <img 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuChee-Bs9jPRLvx0djv24RdjcOsxj_khXA26pgWJAuk7LsXq0yMdmjWLfTqZQAnuUNCQngWelXtpuk-m8YRlEOuTkWjJibL_2Q95WesJnoZdUFGhODeJJ-pBM2LaPDCjNIzIVOU-2YY4i7Wj25klK1HJgwwR88RT0wCmiYWxWY-AK3QEc851HvEr9PP18AOD_pT-dbeWy3i_CGhhmZEwgQAM3buu3XGceiGYu5HkuPd7PcyOiD6BPsRMzYldenFLzEnMUq7Omu9qZo"
                alt="School Reception"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="order-1 lg:order-2 space-y-8">
            <h2 className="font-headline text-4xl text-primary font-bold leading-tight">Empowering Ambition through Curated Learning</h2>
            <div className="w-20 h-1.5 bg-secondary-container rounded-full"></div>
            <div className="space-y-6 text-on-surface-variant text-lg leading-relaxed">
              <p>
                At Bandos Panha International School, our admission process is more than a procedure; it's the start of a partnership. We look for curious minds and spirited characters who will contribute to our vibrant academic community.
              </p>
              <p>
                Our curators of education are here to guide you through every step, ensuring that your child’s transition into our programs—whether Khmer, English, or Chinese—is seamless and inspiring.
              </p>
            </div>
            <div className="pt-4">
              <button className="bg-secondary-container text-on-secondary-container px-10 py-5 rounded-2xl font-bold hover:shadow-xl transition-all flex items-center gap-3 group">
                <span>Schedule a School Tour</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Admission Process Steps */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
          <div className="text-center mb-20">
            <h2 className="font-headline text-4xl text-primary font-bold mb-4">Our Admission Journey</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto text-lg">A transparent, structured path toward academic excellence.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-12">
            {admissionSteps.map((step) => (
              <div key={step.number} className="relative group text-center lg:text-left">
                <div className="mb-6 w-20 h-20 rounded-3xl bg-white flex items-center justify-center text-primary border border-outline-variant/20 shadow-sm group-hover:bg-primary group-hover:text-white transition-all duration-500 mx-auto lg:mx-0">
                  {step.icon}
                </div>
                <h3 className="font-headline font-bold text-xl mb-3 text-primary">{step.number}. {step.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Selection */}
      <section className="py-24 bg-surface">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-4 flex flex-col justify-center">
              <h2 className="font-headline text-4xl text-primary font-bold mb-6">Program Curations</h2>
              <p className="text-on-surface-variant text-lg mb-10 leading-relaxed">We offer diverse academic pathways to suit the global aspirations of our students.</p>
              <div className="flex gap-4">
                <button className="bg-surface-container-high text-primary p-4 rounded-full hover:bg-primary hover:text-white transition-all">
                  <ArrowLeft className="w-6 h-6" />
                </button>
                <button className="bg-primary text-white p-4 rounded-full hover:bg-primary-container transition-all">
                  <ArrowRight className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {programCurations.map((program, idx) => (
                  <Link 
                    key={idx}
                    href={program.link}
                    className="bg-surface-container-low p-10 rounded-3xl flex flex-col justify-between group hover:bg-primary transition-all duration-500 shadow-sm hover:shadow-2xl"
                  >
                    <div>
                      <div className="bg-white p-5 rounded-2xl inline-block mb-10 group-hover:bg-white/10 transition-colors">
                        <div className="text-primary group-hover:text-white transition-colors">
                          {program.icon}
                        </div>
                      </div>
                      <h3 className="font-headline text-2xl font-bold mb-4 text-primary group-hover:text-white transition-colors">{program.title}</h3>
                      <p className="text-on-surface-variant group-hover:text-white/80 text-sm leading-relaxed mb-10">{program.description}</p>
                    </div>
                    <div className="text-primary font-bold group-hover:text-white flex items-center gap-2 transition-colors">
                      Learn More <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility & Required Documents */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Grade Entry */}
          <div>
            <h2 className="font-headline text-3xl text-primary font-bold mb-10">Eligibility & Grade Entry</h2>
            <div className="space-y-4">
              {eligibilityGrades.map((grade, idx) => (
                <div key={idx} className={`bg-white p-8 rounded-2xl border-l-8 ${grade.color} flex justify-between items-center shadow-sm hover:shadow-md transition-all cursor-pointer group`}>
                  <span className="font-bold text-xl text-primary group-hover:translate-x-1 transition-transform">{grade.title}</span>
                  <span className="text-on-surface-variant font-medium">{grade.age}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Documents */}
          <div className="bg-primary p-12 rounded-[40px] text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <h2 className="font-headline text-3xl font-bold mb-10 relative z-10">Required Documentation</h2>
            <ul className="space-y-8 relative z-10">
              {requiredDocs.map((doc, idx) => (
                <li key={idx} className="flex gap-6 items-start group">
                  <div className="mt-1">
                    <CheckCircle2 className="text-secondary-container w-7 h-7" />
                  </div>
                  <div>
                    <p className="font-bold text-xl mb-1">{doc.title}</p>
                    <p className="text-white/60 text-sm">{doc.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Campus Selection Grid */}
      <section className="py-24 bg-surface">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="font-headline text-4xl text-primary font-bold mb-4">Our Campuses</h2>
              <p className="text-on-surface-variant text-lg">Strategic locations providing excellence across Phnom Penh.</p>
            </div>
            <div className="flex gap-2 bg-surface-container-low p-1.5 rounded-2xl">
              <button className="px-8 py-2.5 bg-primary text-white rounded-xl text-sm font-bold shadow-lg">All Districts</button>
              <button className="px-8 py-2.5 text-on-surface-variant rounded-xl text-sm font-bold hover:bg-surface-container-high transition-colors">Boeung Keng Kang</button>
              <button className="px-8 py-2.5 text-on-surface-variant rounded-xl text-sm font-bold hover:bg-surface-container-high transition-colors">Tuol Kork</button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {campuses.map((campus, idx) => (
              <div key={idx} className="group bg-white rounded-3xl overflow-hidden border border-outline-variant/10 hover:shadow-2xl transition-all duration-500">
                <div className="h-64 overflow-hidden relative">
                  <img 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    src={campus.image}
                    alt={campus.name}
                    referrerPolicy="no-referrer"
                  />
                  {campus.tag && (
                    <div className="absolute top-6 right-6 bg-primary text-white text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full font-bold shadow-lg">
                      {campus.tag}
                    </div>
                  )}
                </div>
                <div className="p-8">
                  <h4 className="font-headline font-bold text-2xl mb-3 text-primary">{campus.name}</h4>
                  <p className="text-on-surface-variant text-sm mb-6 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-secondary" /> {campus.location}
                  </p>
                  <button className="text-primary font-bold text-sm flex items-center gap-2 group/btn">
                    View on Map <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <button className="border-2 border-primary text-primary px-12 py-4 rounded-2xl font-bold hover:bg-primary hover:text-white transition-all shadow-sm">
              See All 9 Locations
            </button>
          </div>
        </div>
      </section>

      {/* Important Dates & FAQ */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-20">
          {/* FAQ */}
          <div className="lg:col-span-7">
            <h2 className="font-headline text-3xl text-primary font-bold mb-10">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <details key={idx} className="group bg-white rounded-2xl p-8 border border-outline-variant/10 transition-all shadow-sm">
                  <summary className="flex justify-between items-center font-bold text-xl list-none cursor-pointer text-primary">
                    <span>{faq.question}</span>
                    <ChevronDown className="w-6 h-6 group-open:rotate-180 transition-transform text-secondary" />
                  </summary>
                  <p className="mt-6 text-on-surface-variant leading-relaxed text-lg">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
          {/* Important Dates */}
          <div className="lg:col-span-5">
            <h2 className="font-headline text-3xl text-primary font-bold mb-10">Enrollment Calendar</h2>
            <div className="space-y-8">
              {enrollmentCalendar.map((item, idx) => (
                <div key={idx} className="flex gap-8 items-start group">
                  <div className={`w-20 h-24 rounded-2xl flex flex-col items-center justify-center font-bold shrink-0 shadow-lg transition-transform group-hover:scale-105 ${idx === 0 ? 'bg-secondary-container text-on-secondary-container' : 'bg-white text-primary border border-outline-variant/20'}`}>
                    <span className="text-xs uppercase tracking-widest mb-1">{item.month}</span>
                    <span className="text-3xl font-headline">{item.day}</span>
                  </div>
                  <div>
                    <h4 className="font-headline font-bold text-xl text-primary mb-2">{item.title}</h4>
                    <p className="text-on-surface-variant text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Support */}
      <section className="py-24 border-t border-outline-variant/10 bg-surface-container-low/30">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-16 text-center md:text-left">
          <div className="space-y-6 group">
            <div className="text-primary bg-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform mx-auto md:mx-0">
              <PhoneCall className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-headline font-bold text-2xl text-primary mb-2">Call Admissions</h4>
              <p className="text-on-surface-variant mb-4">Direct support for all enrollment questions.</p>
              <p className="text-primary font-bold text-xl">+855 23 888 999</p>
            </div>
          </div>
          <div className="space-y-6 group">
            <div className="text-primary bg-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform mx-auto md:mx-0">
              <Mail className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-headline font-bold text-2xl text-primary mb-2">Email Support</h4>
              <p className="text-on-surface-variant mb-4">Send us your documents or inquiries anytime.</p>
              <p className="text-primary font-bold text-xl">admission@bandospanha.edu.kh</p>
            </div>
          </div>
          <div className="space-y-6 group">
            <div className="text-primary bg-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform mx-auto md:mx-0">
              <CalendarDays className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-headline font-bold text-2xl text-primary mb-2">Office Hours</h4>
              <p className="text-on-surface-variant mb-4">Visit us at our central office.</p>
              <p className="text-primary font-bold text-xl">Mon - Sat: 7:30 AM - 5:30 PM</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
