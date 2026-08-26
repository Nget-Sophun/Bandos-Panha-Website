'use client';

import { motion } from 'motion/react';
import { 
  Shirt, 
  ShieldCheck, 
  BookOpen, 
  Building2, 
  Clock, 
  RotateCcw, 
  Users, 
  CheckCircle2
} from 'lucide-react';

const feeStructure = [
  {
    title: 'Khmer Program',
    color: 'border-primary',
    textColor: 'text-primary',
    fees: [
      { level: 'Preschool', amount: '$1,250' },
      { level: 'Primary', amount: '$1,850' },
      { level: 'Secondary', amount: '$2,450' },
    ]
  },
  {
    title: 'English Program',
    isPopular: true,
    color: 'bg-primary',
    textColor: 'text-white',
    fees: [
      { level: 'Preschool', amount: '$2,800' },
      { level: 'Primary', amount: '$4,200' },
      { level: 'Secondary', amount: '$5,500' },
    ]
  },
  {
    title: 'Chinese Program',
    color: 'border-secondary',
    textColor: 'text-secondary',
    fees: [
      { level: 'Preschool', amount: '$2,200' },
      { level: 'Primary', amount: '$3,400' },
      { level: 'Secondary', amount: '$4,600' },
    ]
  }
];

const incidentalFees = [
  { title: 'School Uniforms', desc: '$150 - $250 per set (Full academic & PE kit)', icon: <Shirt className="w-8 h-8" /> },
  { title: 'Health Insurance', desc: '$85 per year (Mandatory campus coverage)', icon: <ShieldCheck className="w-8 h-8" /> },
  { title: 'Learning Materials', desc: '$200 per year (Textbooks, digital licenses)', icon: <BookOpen className="w-8 h-8" /> },
  { title: 'Enrollment Fee', desc: '$500 (One-time, non-refundable deposit)', icon: <Building2 className="w-8 h-8" /> },
];

const paymentSchedules = [
  { title: 'Annual', desc: 'Paid in full before August 15th', highlight: '5% Discount', sub: 'Recommended for maximum savings' },
  { title: 'Semi-Annual', desc: 'Two equal installments', highlight: 'Aug 15th • Jan 15th', sub: '2% Processing Fee applies' },
  { title: 'Quarterly', desc: 'Four equal installments', highlight: 'Aug • Nov • Jan • Apr', sub: '5% Processing Fee applies' },
];

export function TuitionFee() {
  return (
    <main className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative flex min-h-[440px] sm:min-h-[600px] items-center justify-center overflow-hidden px-5 sm:px-8 py-20 sm:py-28 text-center">
        <div className="absolute inset-0 z-0">
          <img 
            className="h-full w-full object-cover grayscale-[20%]" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAiBrVRzaiA0W7XOEYGAoJeMz_nZXoCazzr1StzjFqaFidhOeR3l7t01HRuFu7jRdfORox9oWda1I7qQaV6j_PzypV5JjZNhrvIbI8DCTiMCpqTa1jyJtYlTw7IPyCAgY3cJQAxfNV6CE3JBYwfd6e7emtFVpvGUFPyYx0tFvRm8romMz9_3689beWreARNJvyazxuTCq4xGl-SrIhChIzFUf0AifeWcZH3Xq6NbW9to9XLFhCQMj8dsmJDFXeCzBkSk_qdNIr1yEg"
            alt="School Campus"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-primary/90 via-primary/55 to-primary/20"></div>
        </div>
        <div className="relative z-20 mx-auto max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 sm:mb-8 font-headline text-4xl sm:text-5xl font-bold leading-tight text-white md:text-7xl"
          >
            Tuition & Fees
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto max-w-3xl text-base sm:text-xl font-light leading-relaxed text-white/90"
          >
            Transparent and structured fee guidance for our multi-campus school network, ensuring clarity for your child's academic journey.
          </motion.p>
        </div>
      </section>

      {/* Tuition Overview */}
      <section className="py-14 sm:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 lg:gap-20 items-center">
          <div className="space-y-8">
            <div className="inline-block px-4 py-1.5 bg-secondary-container text-on-secondary-container rounded-full text-sm font-bold tracking-widest uppercase">
              Commitment to Excellence
            </div>
            <h2 className="text-3xl sm:text-4xl font-headline font-bold text-primary leading-tight italic">Investing in a Global Future</h2>
            <div className="space-y-6 text-on-surface-variant text-lg leading-relaxed">
              <p>
                At Bandos Panha International Academy, we believe that education is the most significant investment a family can make. Our tuition structure is designed to reflect the high caliber of our international faculty, advanced technological resources, and diverse extracurricular offerings that define the Bandos Panha experience.
              </p>
              <p>
                We are committed to maintaining a transparent pricing model across all our campuses, ensuring that families can plan their children's educational path with confidence and ease.
              </p>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-4 bg-surface-container-low rounded-3xl -z-10 transition-transform group-hover:scale-105"></div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                className="w-full h-72 sm:h-[500px] object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-x6zjwotQaeANp58R21HzOQ0s6XQsJwwX8H49B2n6u_-M4X4VjbGnsg4yUn5fkjudcZfJuSA5CBsBBalg6WoO9T_hdyLsAp7lhrmQ0AS-V2kINkhEAML0TEbQsJJEM6jJ4Zw2g97syMZHTRkdmoTyPrvA9KqnGCUGFSYl8PE4TDvHG_zrVHU3o6A-RJ2h8qPf8z39UMgt5PnoDGkl0mojBQ8cFCg4AWj5kNRvJkVSlLOklrXE_vhhMEoiTtoVo91O52_BX1Amob0"
                alt="Consultation"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="py-14 sm:py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-headline font-bold text-primary mb-4 italic">Program Fee Structure</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto text-lg">Annual tuition rates for the 2024-2025 academic year across our core curriculum tracks.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {feeStructure.map((program, idx) => (
              <div 
                key={idx} 
                className={`p-6 sm:p-10 rounded-3xl flex flex-col transition-all duration-500 ${
                  program.isPopular
                    ? 'bg-primary text-white lg:scale-105 shadow-2xl z-10'
                    : 'bg-white border-t-8 shadow-sm hover:shadow-xl ' + program.color
                }`}
              >
                <div className="flex justify-between items-start mb-8 sm:mb-10">
                  <h3 className={`text-2xl font-headline font-bold italic ${program.isPopular ? 'text-white' : program.textColor}`}>
                    {program.title}
                  </h3>
                  {program.isPopular && (
                    <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                      Most Popular
                    </span>
                  )}
                </div>
                <div className="space-y-6 flex-grow">
                  {program.fees.map((fee, fIdx) => (
                    <div 
                      key={fIdx} 
                      className={`flex justify-between items-center py-5 border-b ${
                        program.isPopular ? 'border-white/20' : 'border-surface-variant'
                      } ${fIdx === program.fees.length - 1 ? 'border-none' : ''}`}
                    >
                      <span className={`font-medium ${program.isPopular ? 'opacity-90' : 'text-on-surface-variant'}`}>{fee.level}</span>
                      <span className={`font-headline text-2xl font-bold ${program.isPopular ? 'text-white' : program.textColor}`}>{fee.amount}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Fees */}
      <section className="py-14 sm:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-xl mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-headline font-bold text-primary mb-4 italic">Incidental & Additional Fees</h2>
            <p className="text-on-surface-variant text-lg">Required one-time or annual costs beyond core tuition.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {incidentalFees.map((fee, idx) => (
              <div key={idx} className="bg-surface-container p-6 sm:p-10 rounded-2xl hover:bg-surface-container-high transition-all group shadow-sm">
                <div className="text-primary mb-6 group-hover:scale-110 transition-transform">
                  {fee.icon}
                </div>
                <h4 className="font-headline font-bold text-xl text-primary mb-3">{fee.title}</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">{fee.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Options */}
      <section className="py-14 sm:py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <h2 className="text-3xl sm:text-4xl font-headline font-bold text-primary text-center mb-12 sm:mb-16 italic">Flexible Payment Schedules</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {paymentSchedules.map((schedule, idx) => (
              <div key={idx} className={`bg-white p-8 sm:p-12 rounded-3xl text-center flex flex-col justify-between shadow-sm hover:shadow-xl transition-all border-2 ${idx === 1 ? 'border-secondary-container/30' : 'border-transparent'}`}>
                <div>
                  <h4 className="text-2xl font-headline font-bold text-primary mb-3">{schedule.title}</h4>
                  <p className="text-on-surface-variant mb-8">{schedule.desc}</p>
                  <div className="font-headline text-4xl font-bold text-secondary mb-3">{schedule.highlight}</div>
                  <p className="text-sm text-on-surface-variant font-medium">{schedule.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Important Considerations */}
      <section className="py-14 sm:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="bg-primary text-white rounded-[28px] sm:rounded-[40px] p-8 sm:p-16 overflow-hidden relative shadow-2xl">
            <div className="absolute right-0 top-0 h-full w-1/3 bg-white/5 skew-x-12 -mr-20"></div>
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
              <div className="lg:col-span-1">
                <h2 className="text-3xl sm:text-4xl font-headline font-bold italic mb-6">Important Considerations</h2>
                <p className="text-emerald-100/80 text-lg leading-relaxed">Key financial policies to ensure smooth enrollment and administrative compliance.</p>
              </div>
              <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
                <div className="space-y-4">
                  <h5 className="font-bold text-xl flex items-center gap-3">
                    <Clock className="w-5 h-5 text-secondary-container" />
                    Late Payments
                  </h5>
                  <p className="text-emerald-100/70 leading-relaxed">A surcharge of 2% per month will be applied to any fees paid after the specified due dates.</p>
                </div>
                <div className="space-y-4">
                  <h5 className="font-bold text-xl flex items-center gap-3">
                    <RotateCcw className="w-5 h-5 text-secondary-container" />
                    Refund Policy
                  </h5>
                  <p className="text-emerald-100/70 leading-relaxed">Notice of withdrawal must be given 30 days prior. Tuition is partially refundable based on the remaining academic term.</p>
                </div>
                <div className="space-y-4">
                  <h5 className="font-bold text-xl flex items-center gap-3">
                    <Users className="w-5 h-5 text-secondary-container" />
                    Sibling Discounts
                  </h5>
                  <p className="text-emerald-100/70 leading-relaxed">Families with multiple children enrolled receive a 10% discount for the second child and 15% for subsequent children.</p>
                </div>
                <div className="space-y-4">
                  <h5 className="font-bold text-xl flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary-container" />
                    Enrollment Deposits
                  </h5>
                  <p className="text-emerald-100/70 leading-relaxed">Seats are only secured upon payment of the enrollment deposit. This is credited toward the first tuition installment.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
