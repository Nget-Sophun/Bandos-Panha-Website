import Link from 'next/link';
import { Facebook, Instagram, Youtube, Phone, Mail, MapPin, Send } from 'lucide-react';
import type { PublicCampus } from '@/lib/campuses';
import type { PublicSiteSettings } from '@/lib/settings';

function phoneHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

export function Footer({ settings, campuses }: { settings: PublicSiteSettings; campuses: PublicCampus[] }) {
  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: settings.facebookUrl },
    { name: 'Telegram', icon: Send, href: settings.telegramUrl },
    { name: 'Instagram', icon: Instagram, href: settings.instagramUrl },
    { name: 'YouTube', icon: Youtube, href: settings.youtubeUrl },
  ];
  const campusLinks = campuses.map((campus) => ({
    name: campus.name,
    href: `/campuses/${campus.slug}`,
  }));

  return (
    <footer className="w-full relative pt-16 pb-8 bg-primary text-white font-body leading-relaxed overflow-visible">
      {/* Wave SVG */}
      <svg 
        className="absolute -top-[50px] md:-top-[100px] left-0 w-full h-[55px] md:h-[105px] fill-primary" 
        preserveAspectRatio="none" 
        viewBox="0 0 1440 100"
      >
        <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,100L1360,100C1280,100,1120,100,960,100C800,100,640,100,480,100C320,100,160,100,80,100L0,100Z"></path>
      </svg>

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Top Section: Logo & Socials */}
        <div className="text-center mb-16 pt-8">
          <div className="text-4xl lg:text-5xl font-headline font-bold text-white tracking-tight mb-6">
            {settings.displayName}
          </div>
          <p className="text-white/80 font-body text-lg leading-relaxed max-w-2xl mx-auto mb-10">
            Cultivating intellectual growth and prestigious leadership through a curated educational experience rooted in Cambodian heritage.
          </p>
          <div className="flex items-center justify-center gap-6">
            {socialLinks.map(({ name, icon: Icon, href }) => (
              <Link
                key={name}
                aria-label={`${name} link`}
                className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary-container transition-all duration-300 group"
                href={href || '/contact'}
              >
                <Icon className="w-5 h-5 text-white group-hover:text-on-secondary-container" />
              </Link>
            ))}
          </div>
        </div>

        {/* Links Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left pt-12 border-t border-white/10">
          <div>
            <h4 className="font-headline text-xl font-bold text-secondary-container mb-8">About School</h4>
            <ul className="space-y-4 font-body text-base">
              <li><Link className="text-white/70 hover:text-white transition-colors" href="/about/bandos-panha">About School</Link></li>
              <li><Link className="text-white/70 hover:text-white transition-colors" href="/programs/khmer-general-education">Programs</Link></li>
              <li><Link className="text-white/70 hover:text-white transition-colors" href="/admission">Admission</Link></li>
              <li><Link className="text-white/70 hover:text-white transition-colors" href="/tuition-fee">Tuition Fee</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-headline text-xl font-bold text-secondary-container mb-8">Resources</h4>
            <ul className="space-y-4 font-body text-base">
              <li><Link className="text-white/70 hover:text-white transition-colors" href="/news-and-events">News & Events</Link></li>
              <li><Link className="text-white/70 hover:text-white transition-colors" href="/campuses">Campuses</Link></li>
              <li><Link className="text-white/70 hover:text-white transition-colors" href="/school-calendar">School Calendar</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-headline text-xl font-bold text-secondary-container mb-8">Contact Details</h4>
            <ul className="space-y-4 font-body text-base text-white/70">
              <li className="flex items-start justify-center md:justify-start gap-3">
                <Phone className="text-secondary-container w-5 h-5 mt-0.5" />
                <a className="hover:text-white transition-colors" href={phoneHref(settings.mainPhone)}>{settings.mainPhone}</a>
              </li>
              <li className="flex items-start justify-center md:justify-start gap-3">
                <Mail className="text-secondary-container w-5 h-5 mt-0.5" />
                <a className="hover:text-white transition-colors" href={`mailto:${settings.mainEmail}`}>{settings.mainEmail}</a>
              </li>
              <li className="flex items-start justify-center md:justify-start gap-3">
                <MapPin className="text-secondary-container w-5 h-5 mt-0.5" />
                <a className="hover:text-white transition-colors" href={settings.mapUrl} rel="noreferrer" target="_blank">Open main map</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Campuses Section */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-8 gap-y-4 text-xs font-body text-white/50">
            <span className="text-secondary-container font-bold uppercase tracking-wider">Our Campuses:</span>
            {campusLinks.length > 0 ? (
              campusLinks.map((campus) => (
                <Link key={campus.href} className="hover:text-white transition-colors" href={campus.href}>
                  {campus.name}
                </Link>
              ))
            ) : (
              <Link className="hover:text-white transition-colors" href="/campuses">
                View campuses
              </Link>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-white/40 font-body">
            Copyright 2026 {settings.displayName}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-8 text-xs font-body">
            <Link className="text-white/40 hover:text-white transition-colors" href="/about/policies-and-terms#privacy">Privacy Policy</Link>
            <Link className="text-white/40 hover:text-white transition-colors" href="/about/policies-and-terms">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
