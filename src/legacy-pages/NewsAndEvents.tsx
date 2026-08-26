'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { useStickyHeaderOffset } from '@/components/useStickyHeaderOffset';
import { 
  ArrowRight, 
  CalendarDays, 
  Search, 
  Megaphone, 
  Trophy, 
  ExternalLink,
  ChevronRight
} from 'lucide-react';

const newsArticles = [
  {
    category: 'Academic News',
    date: 'Oct 24, 2024',
    title: 'Pioneering STEM: New Lab Partnerships with Global Tech Leaders',
    description: 'Our commitment to modernizing the curriculum takes a giant leap as we sign collaborative agreements for advanced robotics and AI learning paths.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRzJ7K67NDrvYV9fhodQcQYNJfzmuLNx1wmBaT3LDHywCdkjv3LtYV5gX52j3z5YUJRKpZrtBb7ebkk6IIe8KMdCpu9dww5kETMya_lkhXZOZDaRmmv26rbvn8zYpRWmx0mZAkCpGZpGb8z0V6-3Dxi68KuiaBjKA-9_qH49b_Tdoxegp3kkUXXsF6ucLNgN0eTmRvZYPxFj3qyjkvDg-putm0VoFeTIoi2kJCzzjg6xVI1lXO1CCZJj0UDFQdIOvh0h2Wb_7l0cE'
  },
  {
    category: 'Student Life',
    date: 'Oct 20, 2024',
    title: 'Green Heart Initiative: Planting for a Sustainable Future',
    description: 'Student leaders organized a campus-wide reforestation day, marking the start of our journey towards a net-zero carbon footprint school environment.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAx9AmnwclDTPb9CFWQxITgAUkxBHD2cMYPQ0V6lPEAcnkiC8sxt5t1MQjkIA35dR6sBZCqh9bSQ1neVhpfK5-EI8O4AjERdd9ZKfnzbXubRgnK2x0QtdMfqqleNYawS0JjPBsQ6JUzmb3QEoCSlcPvR3mNUATUTM23p_YMwssrWahiX_4F9acbQ_Y6BRSoe8eeSE2sLEIG_UOmlxLz1-jlYna0yI2hMo4fcL9fH4MOJj8K7JIlt5Q-pIrINinEP8lH8JAsR7A6yGc'
  }
];

const upcomingEvents = [
  { day: '28', month: 'Oct', title: 'Parent-Teacher Conference', time: '08:00 AM — Campus Auditorium' },
  { day: '02', month: 'Nov', title: 'Annual Cultural Festival', time: '10:00 AM — Main Courtyard' },
  { day: '15', month: 'Nov', title: 'Science Olympiad 2024', time: 'All Day — Multiple Locations' }
];

const notices = [
  { title: 'Holiday Notice', desc: 'The campus will be closed on Nov 9th for Independence Day celebrations.', isUrgent: true },
  { title: 'Bus Schedule Update', desc: 'Revised afternoon routes starting Monday. Please check the student portal.', isUrgent: false }
];

const achievements = [
  { 
    title: 'National Debate Champions', 
    desc: 'Our senior team secured first place in the 2024 Invitational.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAeeXJVLvAO_pTBM4LF5QxoQYQPLqhjE1Sx3GkUzHWPZ4rqO7a3BBiveRwukOx4GlvRiH1ahNc6SH-C1qL4HQkUrBB8R-jVTzoEtL5x56NJq-Feo6lebRayLIGeg-NzXZn3st94nT473LOrp5S-MWrMiCAqhhPQ646Htkg8CMFXkjJX6myIJmr3O20HnR-Atcj76mB1obKIvSkoJebOFhrB22Z7_INx6S7RiDpXGvCj4FPj0E14FSUc6X7NJZDhif88EB7Zago5R68',
    span: 'md:col-span-2 md:row-span-2'
  },
  { 
    title: 'Cultural Arts Night', 
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBTudDM1cihDpwWvgJAQn4VkGE_ylq1A4fT_GPdxMcPfwssd0l5c4GjIvff-Z6zSz2kCjwwOFLk-b3106EELLFkzbzrLtWr_wHx0JmvQ-WyhO6sFLX1PTKIuhWSeG-0oFRpkOqpNNrPUmIZAegTDCF3sLp3TKg1fvw2ybk-zUpCyEZjb8euKW9UAdKGoFWQlzkFifyl3FYjQDSYXa6VE_4Ngtqrw7fqNhbGhwnc2F0VzdbLqziOFz8_YaReQzR9-EpbheGXuT2Sgq0'
  },
  { 
    title: 'Tech Innovators', 
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYDUOiIWMvUCuprkAUbSMv-WtbEy0L_VX8wYdWI7kU3C7cNc0tGG4goe7R6obO8HinWn9DsvAKZj1uTkW-LGimROvTm0F7_sy2baSfQmNK26J_XoO-gWIWD6cDJWMxRJmz3sRpnp3KbZbY42HG6XQ4HHprUbkA28-B4lk5iwYwQ56CYrtYfsb2vnWNOfypMw9fvIyVvWDmvLl7XmnHhIiyuvIwTUpZf3uWoVUUkP5GwvITpzurV7-otJvkmpYoOyqFwUeTr3Kj09Y'
  },
  { 
    title: 'Alumni Success Spotlight', 
    desc: "Class of '22 graduates accepted into Ivy League universities.",
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAz6nWpZu5-5j6LY2mrcFVejsX4YYAqwWcVqiMuMtTcE6c-c6y-eWo2T5v4nQgT8uOeA6O3d3szfJeHm0usJtruvstDGZgEcvmO0hyZuC78zBxH5EGzgk5Yu-FDGnSs2YQJU3MBGtjdlkYTKuATx18278NU7O-f_mRQM2KugnUDxMr_FYMPxjmz2yCCX-X_EeNKCqFlmn2rUAEv3b9IpaMNxn3RcX9aQfZ67cEeF4H6PmHhFbGh_uG1KD4epVEJ8H0Dj8ljLcJ9oFM',
    span: 'md:col-span-2'
  }
];

const campusMoments = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB8uCqgwb2UPeiJioEz2F8BpnAKPLKYcA3jcGbkuTKS7hbZJ3vEBVkq0LOj7TVB19FLRyO22xJamAhTfUWY7dL2pejaNpx8iyGXUlnBFyXeZKYKrcYm-sf5RGU1gMOiGLjs7K6Tl4sQkJK_EqwQ45crnTyteKPF47_fNXCj05StGbu3j6eRSLQC-yk9i4uQfx8B5_jaE4fYlHwOjO-8vIWW8RkeJACLjG7PCBgJ2CbAkzwiFX8lo_1y3VLg-xgnwRR6xz5cS4e-3Z0',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuChec_SH7u4CW_VpZ6WhQoBNrFn1gAlh-xqhzulhdBuGQDtE8tLrk0M1TAwytfW9I8mPw2A_R7ODdaFTLY0BGOjyCqSnfRSm6yvRQLEdtsbQG0-tBE1ZnK94Rqs7WbLjuCcARbxzgVwTCTol94AqGE_lebRhlIeaYKp2C1hqAGK1MJyQbX61ln7ir4gEklIYaN1H6ULRDZaDmHqOad6q5RDo9eGgMdDP-ZeGep7qpHpcGzIfN5lcJWM9SOwmBvt6L4fuIu8qnHRiZU',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBLsDFpdErXwyEqG6-s0pbEyY0QePbGaVCGddYdSRwbbDOZIrQofCrIPIBw4rMV_Ik4MZMykgtuiv1vq1Wzxfh1959HCFyg-II3L9P1ResqpzBRYlyztRbraS_sbwQJExYwOzoCGFmsKSmZ6-2N_PdbCyR4Fzq-7CpO97bXeWgbpce-rOmcF0aEwo5QqgGrrAa-mU_eJ_Cb1-etff4NDF3SjuNE-hyQ7ALijI5ZvyQZXALTZ-KCR_SHmr5t-mDELtEY7sKPTnmISu0',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDSBBsFYivxDWiYuj9zOndxfm1Xo7gXRlqB4gj-O6IQKZw7uPGWEK11vlgxyBQe4ouXZDCaqqICa1M3ZK26-WPlfe_laGITf5df5pOHIWROnzgiHXokz9ejSXhqHZEbA5_FebLaqyhobMYTxzVVFLvk0msicMXGxp9DkNZRQvbtywiMpdJbqz0OpaOofpfNv2ilycirnLXKkWhfUDe_ajBrwz0ut6MANSMF0YyjwxjGzK8Q99UCVVVAKJRaLIiFJZPfJ74JsFIFKrY',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuChbO1hb7j5n6Z6-8PsQ_9G5Do73NNrpQkod6NwzMYwdetq-VwoV5uye1bhA-JjweZG3CUurwbPWwitt44YInRKgQ7hTeZgExsfUopMBqWDzHio1XLyxpDy1jOMXwDciVUTAWM_1oqRTgnRDWQ_LVtuBDy0LfdR8TNbh4mxAQIoIMobq-45wkDhzAhaWnJ9Kqn9mzfclzvQ4GrQ1zioet_e7k3qbau-iGhTrESudIu_dNydpOcPEnFEbmFVz7ooCZn-qqXMVY1uGU8',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBMhKGQwNRTY-w5_PCTfgDqwxfvo17xNg9VgUv_WIhNH30VinxBEeUFsSVz-5HQENKiKhbJWpapaCnIJLFWXX8zbYdxNjfGQzy6740D-odSDxFWoF6OF_pvaBUAD5CgPXB9gnB_oBbu3u4wdSk--1K7QyJvuJYXA-e1xZK76NDHc9H-7I5fKngkGwoWqsrnWx_iywJt4t1hvaWqXLSu2ejG6vSfH7-Jr5BJkW6QsrA8vxAp4RJlDACxesApCZr2QliVN2xpLNBULvg'
];

export function NewsAndEvents() {
  const stickyHeaderOffset = useStickyHeaderOffset();

  return (
    <main className="w-full">
      {/* Hero Section */}
      <header className="relative h-[450px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5B9mVq1o8Oi-mukhM9LP6YRJ2MlTy7it1wl8-gAKn8McV-QbVQ9iEZap_n-A66SJiQDDgIP11QxH8PxzCixl5NsU_oicJb4SlFHXOaCXgsehDowakPzcgbYhXFcAK5TTnVDBnuzCjOP9tpLi1oyjRFOCVIyvuymBOCCQ5McQapEjCs7rxZ0PbPv47R6KunOMcOFwsRKhwrr4B6iHorvqikukzZQOCXjHYxPb9Po9gLCKBiq_5jn7u3hk8gCJ3fuS09NM0xEF7PHQ"
            alt="Campus Architecture"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/70 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl md:text-7xl font-headline font-bold text-white mb-4 leading-tight"
          >
            News & Events
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/90 text-lg md:text-xl max-w-xl font-body leading-relaxed"
          >
            Staying updated with the pulse of school life, academic breakthroughs, and our vibrant community activities.
          </motion.p>
        </div>
      </header>

      {/* Introductory Section */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-end">
            <div className="md:col-span-7">
              <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm mb-6 block">Our Commitment</span>
              <h2 className="text-4xl md:text-5xl font-headline text-primary font-bold leading-tight">
                Transparent communication is the cornerstone of our academic excellence.
              </h2>
            </div>
            <div className="md:col-span-5">
              <p className="text-on-surface-variant leading-relaxed text-lg pb-1">
                At Bandos Panha, we believe that keeping our community informed fosters a culture of trust and shared growth. This portal serves as the official archive for our journey towards educational distinction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured News */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="group relative overflow-hidden rounded-[32px] bg-surface-container-low flex flex-col md:flex-row h-auto md:h-[550px] shadow-2xl">
            <div className="md:w-3/5 overflow-hidden">
              <img 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAeXBVi2koqD8Kka5ABKIHc9v1sCOTJyAv-6bZchovLhYutIWj21pZJdHLKEHUwhXnTb-mdjSn0s3Es5IhSwCZCjfTX2lqhIpLYcU8Ul9QW99yT6Lz-FguHS1ZQQrG7N_4APW1Zgb8fOydMs1GBqdbnWLhHcG6lT0TSw1sDPcfxUTmq-_jIPLiqDDTbfpPnh3UcenLjcxdvk7STKo5OV6RpH0bwF-vWNW9wWnRkDa5aDogPk3xtjx4oxHiGfsqwo-Zai2Hjt_YcLh8"
                alt="New Campus"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="md:w-2/5 p-12 md:p-16 flex flex-col justify-center">
              <span className="inline-block bg-secondary-container text-on-secondary-container px-4 py-1.5 rounded-full text-xs font-bold mb-8 w-fit uppercase tracking-widest">Spotlight</span>
              <h3 className="text-3xl md:text-4xl font-headline font-bold mb-6 text-primary leading-tight">Grand Opening of the 9th Campus: A New Era of Learning</h3>
              <p className="text-on-surface-variant mb-10 leading-relaxed text-lg">
                Expanding our horizons to meet the growing needs of the next generation. Join us as we explore the state-of-the-art facilities designed for holistic development.
              </p>
              <Link href="/news-detail" className="flex items-center text-primary font-bold hover:gap-4 transition-all text-lg group/link">
                Read the full story 
                <ArrowRight className="ml-3 w-6 h-6 transition-transform group-hover/link:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Bar */}
      <section
        className="sticky z-40 bg-surface/90 backdrop-blur-xl border-y border-outline-variant/10 transition-[top] duration-300 ease-out"
        style={{ top: `${stickyHeaderOffset}px` }}
      >
        <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between overflow-x-auto whitespace-nowrap scrollbar-hide">
          <div className="flex space-x-3">
            {['All', 'Academic News', 'Events', 'Student Life', 'Announcements'].map((filter, idx) => (
              <button 
                key={idx}
                className={`px-8 py-2.5 rounded-full font-bold text-sm transition-all ${idx === 0 ? 'bg-primary text-white shadow-lg' : 'text-on-surface-variant hover:bg-surface-container-high'}`}
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="hidden md:flex items-center text-on-surface-variant/60 bg-surface-container-low px-6 py-2.5 rounded-full border border-outline-variant/10">
            <Search className="w-4 h-4 mr-3" />
            <span className="text-sm font-bold tracking-wide">Search updates</span>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-24 bg-surface-container-low/30">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
            {/* News Listing */}
            <div className="lg:col-span-2 space-y-20">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {newsArticles.map((article, idx) => (
                  <Link href="/news-detail" key={idx} className="flex flex-col group cursor-pointer">
                    <div className="aspect-[4/3] rounded-[24px] overflow-hidden mb-8 shadow-lg">
                      <img 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                        src={article.image}
                        alt={article.title}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex items-center space-x-4 mb-4">
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">{article.category}</span>
                      <span className="w-1.5 h-1.5 bg-secondary-container rounded-full"></span>
                      <time className="text-xs font-bold text-on-surface-variant/60">{article.date}</time>
                    </div>
                    <h4 className="text-2xl font-headline font-bold mb-4 leading-tight group-hover:text-primary transition-colors">{article.title}</h4>
                    <p className="text-on-surface-variant text-sm leading-relaxed line-clamp-3 mb-6">
                      {article.description}
                    </p>
                    <div className="mt-auto flex items-center text-primary font-bold text-sm group-hover:gap-2 transition-all">
                      Read More <ChevronRight className="w-4 h-4" />
                    </div>
                  </Link>
                ))}
              </div>
              <div className="flex justify-center pt-10">
                <button className="px-16 py-4 border-2 border-primary text-primary rounded-2xl font-bold hover:bg-primary hover:text-white transition-all shadow-sm">
                  Explore More News
                </button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-16">
              {/* Upcoming Events */}
              <div className="bg-white p-10 rounded-[32px] shadow-xl border border-outline-variant/10">
                <h3 className="text-2xl font-headline font-bold mb-10 flex items-center text-primary">
                  <CalendarDays className="mr-4 text-secondary w-7 h-7" />
                  Upcoming Events
                </h3>
                <div className="space-y-10">
                  {upcomingEvents.map((event, idx) => (
                    <div key={idx} className="flex items-start group cursor-pointer">
                      <div className="flex-shrink-0 w-14 text-center">
                        <span className="block text-3xl font-headline font-bold text-primary group-hover:scale-110 transition-transform">{event.day}</span>
                        <span className="block text-[10px] font-bold uppercase tracking-widest text-secondary mt-1">{event.month}</span>
                      </div>
                      <div className="ml-8">
                        <h5 className="font-bold text-on-surface group-hover:text-primary transition-colors text-lg leading-tight">{event.title}</h5>
                        <p className="text-xs text-on-surface-variant/70 mt-2 font-medium">{event.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-12 py-4 bg-surface-container-low text-on-surface-variant text-sm font-bold rounded-2xl hover:bg-primary hover:text-white transition-all">
                  View Full Calendar
                </button>
              </div>

              {/* Notices */}
              <div className="space-y-8">
                <h3 className="text-xl font-headline font-bold flex items-center text-primary">
                  <Megaphone className="mr-3 text-secondary w-6 h-6" />
                  Important Notices
                </h3>
                <div className="space-y-4">
                  {notices.map((notice, idx) => (
                    <div key={idx} className={`p-6 rounded-2xl border-l-8 ${notice.isUrgent ? 'bg-error-container/10 border-error' : 'bg-primary/5 border-primary'} shadow-sm`}>
                      <p className={`text-sm font-bold ${notice.isUrgent ? 'text-error' : 'text-primary'}`}>{notice.title}</p>
                      <p className="text-xs text-on-surface-variant mt-2 leading-relaxed font-medium">{notice.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-secondary font-bold tracking-[0.3em] uppercase text-sm mb-6 block">Excellence in Action</span>
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary italic">Celebrating Our Community’s Achievements</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {achievements.map((item, idx) => (
              <div 
                key={idx} 
                className={`${item.span || ''} relative group overflow-hidden rounded-[32px] h-80 md:h-auto shadow-lg`}
              >
                <img 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent flex flex-col justify-end p-10 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  <div className="bg-secondary-container w-10 h-10 rounded-full flex items-center justify-center mb-4">
                    <Trophy className="w-5 h-5 text-on-secondary-container" />
                  </div>
                  <h5 className="text-white font-headline text-2xl font-bold">{item.title}</h5>
                  {item.desc && <p className="text-white/80 text-sm mt-3 font-light leading-relaxed">{item.desc}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus Moments Gallery */}
      <section className="py-24 bg-surface-container-low/30">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl font-headline font-bold text-primary italic">Campus Moments</h2>
              <p className="text-on-surface-variant text-lg mt-3">A visual journey through our daily school life.</p>
            </div>
            <a className="text-primary font-bold flex items-center hover:text-secondary transition-colors text-lg group" href="#">
              View Full Gallery 
              <ExternalLink className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {campusMoments.map((img, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 0.98 }}
                className="aspect-square rounded-2xl overflow-hidden shadow-md cursor-pointer"
              >
                <img 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" 
                  src={img}
                  alt={`Campus Moment ${idx + 1}`}
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
