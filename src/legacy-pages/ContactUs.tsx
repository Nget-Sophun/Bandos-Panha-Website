'use client';

import { motion } from 'motion/react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Map as MapIcon, 
  ExternalLink, 
  Navigation, 
  ChevronDown,
  ArrowRight,
  MessageSquare,
  Clock
} from 'lucide-react';
import { useState } from 'react';

const contactCards = [
  {
    title: 'Main Office',
    icon: <MapPin className="w-6 h-6" />,
    content: (
      <p className="text-on-surface-variant leading-relaxed">
        No. 123, Preah Sihanouk Blvd,<br />Phnom Penh, Cambodia
      </p>
    ),
    border: false
  },
  {
    title: 'Phone Support',
    icon: <Phone className="w-6 h-6" />,
    content: (
      <div className="space-y-1">
        <p className="text-on-surface-variant leading-relaxed">+855 (0) 23 456 789</p>
        <p className="text-on-surface-variant leading-relaxed">Mon - Fri, 8:00 AM - 5:00 PM</p>
      </div>
    ),
    border: true
  },
  {
    title: 'Email Us',
    icon: <Mail className="w-6 h-6" />,
    content: (
      <div className="space-y-1">
        <p className="text-on-surface-variant leading-relaxed">info@bandospanha.edu.kh</p>
        <p className="text-on-surface-variant leading-relaxed">admissions@bandospanha.edu.kh</p>
      </div>
    ),
    border: false
  }
];

const campuses = [
  { name: 'Tuol Kork Campus', location: 'No. 45, St. 289, Phnom Penh', phone: '023 888 111' },
  { name: 'Boeung Keng Kang Campus', location: 'St. 302, BKK1, Phnom Penh', phone: '023 888 222' },
  { name: 'Siem Reap Campus', location: 'Wat Bo Road, Siem Reap City', phone: '063 888 333' },
  { name: 'Battambang Campus', location: 'St. 03, Battambang Town', phone: '053 888 444' },
  { name: 'Kampot Campus', location: 'Riverside Blvd, Kampot Town', phone: '033 888 555' },
  { name: 'Sihanoukville Campus', location: 'Ekareach St, Sihanoukville', phone: '034 888 666' },
  { name: 'Russey Keo Campus', location: '#420, St. 598, Russey Keo, Phnom Penh', phone: '023 666 777' },
  { name: 'Battambang Town Campus', location: 'St. 03, Battambang Town', phone: '053 888 444' },
  { name: 'Chroy Changvar Campus', location: 'St. 6A, Chroy Changvar, Phnom Penh', phone: '023 111 222' },
];

const faqs = [
  {
    question: 'How can I apply for the next academic year?',
    answer: 'You can apply directly through our online portal or visit any of our campuses to speak with an admissions officer. The next intake period starts in October, but we accept rolling applications for mid-year transfers.'
  },
  {
    question: 'Which campus should I contact for international programs?',
    answer: 'While all campuses can provide initial information, the Tuol Kork Main Campus in Phnom Penh manages the coordination for all International Baccalaureate and foreign exchange programs.'
  },
  {
    question: 'Do you offer scholarships for new students?',
    answer: 'Yes, Bandos Panha offers merit-based scholarships of up to 50% for high-achieving students. Financial aid is also available based on need-assessment. Please contact the Financial Aid office for details.'
  }
];

export function ContactUs() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="w-full">
      {/* Hero Section */}
      <header className="relative pt-48 pb-32 px-8 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover brightness-[0.3]" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB18sREX508I-fyaZg2fFrBMLBCdkZFnYAn9bsbU0yxzrg4TZE576XWiMFR1zYvCq81dPb5MOkmZRlnrcQv5bIxwocXK-R_akEAin8a3c9b0UXSE2PywLm-jkX93c3oeWezNECMJ5TmP11S3AXPEGMRGsPUU-ynVEVcxa7R1MhtZFgjj6WLPHqTcbtL84LyF50mLiKGYA2bPqZcpXBGAaNJ5loKhth-SDKbrg5OEYy2OChy_PtqnmdE1MF3OhQttpIPDk_Hm8Z2gOs"
            alt="Campus Hero"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-start space-y-6">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-secondary-container text-on-secondary-container px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest"
          >
            Connect With Us
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-headline font-bold text-white max-w-3xl leading-tight"
          >
            Contact Bandos Panha
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/80 max-w-2xl font-body"
          >
            We are here to help you with admissions, programs, and general inquiries. Start your academic journey with Cambodia's leading educational institution.
          </motion.p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-8 -mt-16 relative z-20">
        {/* Primary Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {contactCards.map((card, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * idx }}
              className={`bg-white p-8 rounded-2xl shadow-xl transition-all hover:bg-surface-container-low group ${card.border ? 'border-b-4 border-secondary' : ''}`}
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                {card.icon}
              </div>
              <h3 className="text-xl font-headline font-bold mb-3 text-primary">{card.title}</h3>
              {card.content}
            </motion.div>
          ))}
        </div>

        {/* Inquiry Form & Map */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32 items-start">
          <div className="bg-surface-container-low p-10 md:p-12 rounded-3xl shadow-sm">
            <div className="mb-10">
              <h2 className="text-3xl font-headline font-bold mb-4 text-primary">Send an Inquiry</h2>
              <p className="text-on-surface-variant">Fill out the form below and our admissions team will contact you within 24 hours.</p>
            </div>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-on-surface-variant ml-1">Full Name</label>
                  <input 
                    className="w-full bg-white border border-outline-variant/20 rounded-xl p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" 
                    placeholder="Your name" 
                    type="text"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-on-surface-variant ml-1">Phone Number</label>
                  <input 
                    className="w-full bg-white border border-outline-variant/20 rounded-xl p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" 
                    placeholder="+855 ..." 
                    type="tel"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-on-surface-variant ml-1">Email Address</label>
                <input 
                  className="w-full bg-white border border-outline-variant/20 rounded-xl p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" 
                  placeholder="email@example.com" 
                  type="email"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-on-surface-variant ml-1">Inquiry Type</label>
                <select className="w-full bg-white border border-outline-variant/20 rounded-xl p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all appearance-none cursor-pointer">
                  <option>New Admissions</option>
                  <option>Academic Programs</option>
                  <option>Career Opportunities</option>
                  <option>General Inquiries</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-on-surface-variant ml-1">Message</label>
                <textarea 
                  className="w-full bg-white border border-outline-variant/20 rounded-xl p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none" 
                  placeholder="How can we help you?" 
                  rows={4}
                ></textarea>
              </div>
              <button className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-lg hover:bg-primary-container transition-all active:scale-[0.98]">
                Submit Inquiry
              </button>
            </form>
          </div>

          <div className="space-y-12">
            <div className="bg-surface-container shadow-inner rounded-3xl overflow-hidden h-[450px] relative">
              <div className="absolute inset-0 bg-emerald-900/5 flex flex-col items-center justify-center text-center p-8 z-10">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-md text-primary">
                  <MapIcon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-headline font-bold mb-2 text-primary">Our Campus Location</h3>
                <p className="text-on-surface-variant mb-6">Explore our main campus facilities in the heart of Phnom Penh.</p>
                <button className="text-primary font-bold hover:underline flex items-center gap-2">
                  Open in Google Maps <ExternalLink className="w-4 h-4" />
                </button>
              </div>
              <img 
                className="w-full h-full object-cover opacity-20 grayscale" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBULktMYvkmsflDjnZqwRZrNGXJvDPx_6cWbrg7mjhJy9Pgk2uOuhjk8ucE_PH6femw7eZNAw1ufYD7IaKuIqrtvxgAENvoyZcFr82iw0grl7KTFkBDNmGVdJ9US-G6wdQ7Ljlgd-t7fwPXcsM7Y_JC5veLM2GdDULEjjRXe9vP_kSwkzKhL3BVJc--sjxYxb50YKJRFWrK9Rl-ByTV0IcscHCtOz_d7ccvN_Mh4WvW0g6SXN_N1zdTiO42iA9FXZO6qnZ4-7NDH9E"
                alt="Phnom Penh Map"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="bg-secondary-container/20 p-8 rounded-3xl border-l-8 border-secondary shadow-sm">
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-secondary mt-1" />
                <div>
                  <h4 className="text-xl font-headline font-bold mb-2 text-primary">Visit Us Today</h4>
                  <p className="text-on-surface-variant leading-relaxed">
                    Campus tours are available every Tuesday and Thursday from 2:00 PM to 4:00 PM. No prior booking required for groups under five people.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Campus Directory */}
        <section className="mb-32">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-4xl font-headline font-bold mb-4 text-primary">Our 9 Campuses</h2>
              <p className="text-on-surface-variant max-w-xl">Find the Bandos Panha campus nearest to you. Each location offers the same standard of excellence with specialized local facilities.</p>
            </div>
            <div className="flex gap-4">
              <span className="px-6 py-2 bg-surface-container-high rounded-full text-sm font-bold text-primary">Phnom Penh (5)</span>
              <span className="px-6 py-2 bg-surface-container-high rounded-full text-sm font-bold text-primary">Provinces (4)</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {campuses.map((campus, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-surface-container-low hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-outline-variant/10 group">
                <h4 className="font-headline font-bold text-xl mb-2 text-primary">{campus.name}</h4>
                <p className="text-sm text-on-surface-variant mb-6">{campus.location}</p>
                <div className="flex items-center gap-6 text-xs font-bold text-primary">
                  <span className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-secondary" /> {campus.phone}
                  </span>
                  <span className="flex items-center gap-2 cursor-pointer hover:text-secondary transition-colors">
                    <Navigation className="w-4 h-4 text-secondary" /> Directions
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <button className="px-10 py-4 border-2 border-primary text-primary font-bold rounded-xl hover:bg-primary hover:text-white transition-all shadow-sm">
              View All Locations
            </button>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mb-32 max-w-4xl mx-auto">
          <h2 className="text-4xl font-headline font-bold mb-12 text-center text-primary">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <details 
                key={idx} 
                className="group bg-white rounded-2xl overflow-hidden border border-outline-variant/10 transition-all shadow-sm"
                open={idx === 0}
              >
                <summary className="flex justify-between items-center p-6 cursor-pointer font-bold text-xl list-none text-primary group-open:bg-surface-container-low/30">
                  <span>{faq.question}</span>
                  <ChevronDown className="w-6 h-6 transition-transform group-open:rotate-180 text-secondary" />
                </summary>
                <div className="p-8 text-on-surface-variant leading-relaxed text-lg border-t border-outline-variant/5">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
