'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Map as MapIcon, 
  ExternalLink, 
  Navigation, 
  ChevronDown,
  Clock,
  CheckCircle2,
  AlertCircle,
  Send
} from 'lucide-react';
import { useState } from 'react';
import type { PublicCampus } from '@/lib/campuses';
import type { PublicSiteSettings } from '@/lib/settings';

function getContactCards(settings: PublicSiteSettings) {
  return [
    {
      title: 'Main Office',
      icon: <MapPin className="w-6 h-6" />,
      content: (
        <p className="text-on-surface-variant leading-relaxed">
          <a className="hover:text-primary transition-colors" href={settings.mapUrl} rel="noreferrer" target="_blank">
            Open main campus map
          </a>
        </p>
      ),
      border: false
    },
    {
      title: 'Phone Support',
      icon: <Phone className="w-6 h-6" />,
      content: (
        <div className="space-y-1">
          <p className="text-on-surface-variant leading-relaxed">{settings.mainPhone}</p>
          <p className="text-on-surface-variant text-sm">Mon - Fri, 8:00 AM - 5:00 PM</p>
        </div>
      ),
      border: true
    },
    {
      title: 'Email Us',
      icon: <Mail className="w-6 h-6" />,
      content: (
        <div className="space-y-1">
          <p className="text-on-surface-variant leading-relaxed">{settings.mainEmail}</p>
          <p className="text-on-surface-variant text-sm">Admissions and general inquiries</p>
        </div>
      ),
      border: false
    }
  ];
}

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

type InquiryFormData = {
  name: string;
  phone: string;
  email: string;
  inquiryType: string;
  message: string;
};

const initialFormData: InquiryFormData = {
  name: '',
  phone: '',
  email: '',
  inquiryType: 'New Admissions',
  message: '',
};

export function ContactUs({ settings, campuses }: { settings: PublicSiteSettings; campuses: PublicCampus[] }) {
  const contactCards = getContactCards(settings);
  const phnomPenhCampuses = campuses.filter((campus) => campus.province === 'Phnom Penh' || campus.city === 'Phnom Penh').length;
  const provinceCampuses = Math.max(campuses.length - phnomPenhCampuses, 0);

  // Inquiry form state
  const [formData, setFormData] = useState<InquiryFormData>(initialFormData);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [successMessage, setSuccessMessage] = useState<string>('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill in your name, email, and message.');
      return;
    }

    setStatus('loading');
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(data?.message || 'Failed to send your inquiry. Please try again.');
      }

      setStatus('success');
      setSuccessMessage(data?.message || 'Thank you! Your inquiry has been sent — our team will contact you within 24 hours.');
      setFormData(initialFormData);
    } catch (err) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setErrorMessage('');
    setSuccessMessage('');
    setFormData(initialFormData);
  };

  return (
    <main className="w-full">
      {/* Hero Section */}
      <header className="relative flex min-h-[440px] sm:min-h-[600px] items-center justify-center overflow-hidden px-5 sm:px-8 py-20 sm:py-28 text-center">
        <div className="absolute inset-0 z-0">
          <img 
            className="h-full w-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB18sREX508I-fyaZg2fFrBMLBCdkZFnYAn9bsbU0yxzrg4TZE576XWiMFR1zYvCq81dPb5MOkmZRlnrcQv5bIxwocXK-R_akEAin8a3c9b0UXSE2PywLm-jkX93c3oeWezNECMJ5TmP11S3AXPEGMRGsPUU-ynVEVcxa7R1MhtZFgjj6WLPHqTcbtL84LyF50mLiKGYA2bPqZcpXBGAaNJ5loKhth-SDKbrg5OEYy2OChy_PtqnmdE1MF3OhQttpIPDk_Hm8Z2gOs"
            alt="Campus Hero"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/55 to-primary/20" />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6 sm:mb-8 font-headline text-4xl sm:text-5xl font-bold leading-tight text-white md:text-7xl"
          >
            Contact Bandos Panha
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto max-w-3xl text-base sm:text-xl font-light leading-relaxed text-white/90"
          >
            We are here to help you with admissions, programs, and general inquiries. Start your academic journey with Cambodia&apos;s leading educational institution.
          </motion.p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 -mt-12 sm:-mt-16 relative z-20">
        {/* Primary Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-16 sm:mb-24">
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 mb-20 sm:mb-32 items-start">
          <div className="bg-surface-container-low p-6 sm:p-10 md:p-12 rounded-3xl shadow-sm">
            <div className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-headline font-bold mb-3 text-primary">Send an Inquiry</h2>
              <p className="text-on-surface-variant">Fill out the form below and our admissions team will contact you within 24 hours.</p>
            </div>

            {status === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-2xl border border-emerald-200 bg-emerald-50/90 p-8 text-center"
              >
                <div className="mx-auto w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold font-headline text-emerald-950 mb-2">Inquiry Received</h3>
                <p className="text-emerald-800 text-sm leading-relaxed mb-6">
                  {successMessage}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-2.5 bg-emerald-700 text-white text-sm font-semibold rounded-xl hover:bg-emerald-800 transition-colors shadow-sm"
                >
                  Send Another Inquiry
                </button>
              </motion.div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="inquiry-name" className="text-sm font-bold text-on-surface-variant ml-1">Full Name *</label>
                    <input 
                      id="inquiry-name"
                      className="w-full bg-white border border-outline-variant/20 rounded-xl p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all disabled:opacity-50" 
                      placeholder="Your name" 
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      disabled={status === 'loading'}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="inquiry-phone" className="text-sm font-bold text-on-surface-variant ml-1">Phone Number</label>
                    <input 
                      id="inquiry-phone"
                      className="w-full bg-white border border-outline-variant/20 rounded-xl p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all disabled:opacity-50" 
                      placeholder={settings.mainPhone || '+855 23 999 888'} 
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      disabled={status === 'loading'}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="inquiry-email" className="text-sm font-bold text-on-surface-variant ml-1">Email Address *</label>
                  <input 
                    id="inquiry-email"
                    className="w-full bg-white border border-outline-variant/20 rounded-xl p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all disabled:opacity-50" 
                    placeholder="email@example.com" 
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={status === 'loading'}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="inquiry-type" className="text-sm font-bold text-on-surface-variant ml-1">Inquiry Type</label>
                  <select 
                    id="inquiry-type"
                    className="w-full bg-white border border-outline-variant/20 rounded-xl p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all appearance-none cursor-pointer disabled:opacity-50"
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleChange}
                    disabled={status === 'loading'}
                  >
                    <option value="New Admissions">New Admissions</option>
                    <option value="Academic Programs">Academic Programs</option>
                    <option value="Career Opportunities">Career Opportunities</option>
                    <option value="General Inquiries">General Inquiries</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="inquiry-message" className="text-sm font-bold text-on-surface-variant ml-1">Message *</label>
                  <textarea 
                    id="inquiry-message"
                    className="w-full bg-white border border-outline-variant/20 rounded-xl p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none disabled:opacity-50" 
                    placeholder="How can we help you?" 
                    rows={4}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    disabled={status === 'loading'}
                    required
                  ></textarea>
                </div>

                {status === 'error' && (
                  <div className="rounded-xl border border-red-200 bg-red-50/90 p-4 text-sm text-red-800 flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <span>{errorMessage || 'Something went wrong. Please try again.'}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-lg hover:bg-primary-container transition-all active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {status === 'loading' ? (
                    <>
                      <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Inquiry</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          <div className="space-y-8 lg:space-y-12">
            <div className="bg-surface-container shadow-inner rounded-3xl overflow-hidden h-72 sm:h-[450px] relative">
              <div className="absolute inset-0 bg-emerald-900/5 flex flex-col items-center justify-center text-center p-8 z-10">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-md text-primary">
                  <MapIcon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-headline font-bold mb-2 text-primary">Our Campus Location</h3>
                <p className="text-on-surface-variant mb-6">Explore our main campus facilities in the heart of Phnom Penh.</p>
                <a
                  className="text-primary font-bold hover:underline flex items-center gap-2"
                  href={settings.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open in Google Maps <ExternalLink className="w-4 h-4" />
                </a>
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
                <Clock className="w-6 h-6 text-secondary mt-1 shrink-0" />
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
        <section className="mb-20 sm:mb-32">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 sm:mb-12 gap-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-headline font-bold mb-4 text-primary">Our Campuses</h2>
              <p className="text-on-surface-variant max-w-xl">Find the Bandos Panha campus nearest to you. Each published location offers the same standard of excellence with specialized local facilities.</p>
            </div>
            <div className="flex flex-wrap gap-3 sm:gap-4">
              <span className="px-6 py-2 bg-surface-container-high rounded-full text-sm font-bold text-primary">Published ({campuses.length})</span>
              <span className="px-6 py-2 bg-surface-container-high rounded-full text-sm font-bold text-primary">Provinces ({provinceCampuses})</span>
            </div>
          </div>
          {campuses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {campuses.map((campus) => {
                const campusPhone = campus.phone ?? settings.mainPhone;

                return (
                  <div key={campus.slug} className="p-8 rounded-2xl bg-surface-container-low hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-outline-variant/10 group">
                    <h3 className="font-headline font-bold text-xl mb-2 text-primary">{campus.name}</h3>
                    <p className="text-sm text-on-surface-variant mb-6">{campus.address}</p>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-bold text-primary">
                      <a className="flex items-center gap-2 hover:text-secondary transition-colors" href={`tel:${campusPhone.replace(/[^\d+]/g, '')}`}>
                        <Phone className="w-4 h-4 text-secondary" /> {campusPhone}
                      </a>
                      <a
                        className="flex items-center gap-2 cursor-pointer hover:text-secondary transition-colors"
                        href={campus.mapUrl ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(campus.name + ' ' + campus.address)}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Navigation className="w-4 h-4 text-secondary" /> Directions
                      </a>
                    </div>
                    <Link className="mt-6 inline-flex text-xs font-bold uppercase tracking-widest text-primary hover:text-secondary transition-colors" href={`/campuses/${campus.slug}`}>
                      View Campus
                    </Link>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl bg-surface-container-low p-8 text-center text-on-surface-variant">
              Published campus information will appear here once it is available.
            </div>
          )}
          <div className="mt-12 text-center">
            <Link href="/campuses" className="inline-flex px-10 py-4 border-2 border-primary text-primary font-bold rounded-xl hover:bg-primary hover:text-white transition-all shadow-sm">
              View All Locations
            </Link>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mb-20 sm:mb-32 max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-headline font-bold mb-10 sm:mb-12 text-center text-primary">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <details 
                key={idx} 
                className="group bg-white rounded-2xl overflow-hidden border border-outline-variant/10 transition-all shadow-sm"
                open={idx === 0}
              >
                <summary className="flex justify-between items-center gap-4 p-6 cursor-pointer font-bold text-lg sm:text-xl list-none text-primary group-open:bg-surface-container-low/30">
                  <span>{faq.question}</span>
                  <ChevronDown className="w-6 h-6 shrink-0 transition-transform group-open:rotate-180 text-secondary" />
                </summary>
                <div className="p-6 sm:p-8 text-on-surface-variant leading-relaxed text-base sm:text-lg border-t border-outline-variant/5">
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