'use client';

import { motion } from 'motion/react';
import { 
  MapPin, 
  Users, 
  GraduationCap, 
  Beaker, 
  BookOpen, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Apple,
  Music,
  Dumbbell,
  Globe,
  Languages,
  BookText
} from 'lucide-react';

const academicPathways = [
  {
    title: 'Khmer National',
    desc: 'Fully accredited by MoEYS, focusing on deep linguistic mastery and Cambodian heritage.',
    tags: ['K-12', 'MoEYS Standard'],
    icon: <BookText className="w-6 h-6" />,
    color: 'border-primary',
    bgColor: 'bg-primary/10',
    textColor: 'text-primary'
  },
  {
    title: 'International English',
    desc: 'Cambridge-aligned curriculum fostering critical thinking and global communication skills.',
    tags: ['Primary - IGCSE', 'ESL Focused'],
    icon: <Globe className="w-6 h-6" />,
    color: 'border-secondary',
    bgColor: 'bg-secondary/10',
    textColor: 'text-secondary'
  },
  {
    title: 'Mandarin Excellence',
    desc: 'HSK-aligned program integrating language learning with business and cultural ethics.',
    tags: ['Elementary+', 'HSK Prep'],
    icon: <Languages className="w-6 h-6" />,
    color: 'border-tertiary',
    bgColor: 'bg-tertiary/10',
    textColor: 'text-tertiary'
  }
];

const smallHighlights = [
  { title: 'Safe Campus', desc: '24/7 security and advanced monitoring systems.', icon: <ShieldCheck className="w-5 h-5" /> },
  { title: 'Nutritional Focus', desc: 'In-house cafeteria providing balanced, healthy meals.', icon: <Apple className="w-5 h-5" /> },
  { title: 'Arts & Music', desc: 'Dedicated studios for performance and visual arts.', icon: <Music className="w-5 h-5" /> },
  { title: 'Sports Complex', desc: 'Indoor gymnasium and Olympic-standard swimming pool.', icon: <Dumbbell className="w-5 h-5" /> },
];

export function CampusDetail() {
  return (
    <main className="w-full">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKNAYG5FZxIE49MeaDGx6ZJwf2bxX5Pqkyr6298mIF-XJh0rBLHXdImdIzZZb6I8yyGksNyTHg8KCElhQ3N8xNbmddfioMzVp05ISqrmm0P29fH2XXE2MXHZuVo6VTI2-nUNTP-7gismQazXYask1TALT8fdeDh_fa2ChSRfDW4YGlwwFbQa2GZ2_c96Mesl3R6LAgGrjHacfOcK3zkncKkZfr6brMOfw1-klVjfQTiVxkBNNnOvGMgqmxo7VcpCwY2D698E1PFPg"
            alt="Central Campus"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-transparent z-10"></div>
        </div>
        <div className="relative z-20 max-w-7xl mx-auto px-8 w-full">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block bg-secondary-container text-on-secondary-container px-4 py-1 rounded-full text-sm font-bold tracking-widest uppercase mb-6"
            >
              Our Flagship Location
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl text-white font-headline font-bold leading-tight mb-6"
            >
              Central Campus
            </motion.h1>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-3 text-emerald-100 text-xl font-medium"
            >
              <MapPin className="w-6 h-6 text-secondary-container" />
              <span>Norodom Boulevard, Phnom Penh</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Facts Bento */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Overview */}
            <div className="md:col-span-2 p-12 bg-surface-container-low rounded-3xl flex flex-col justify-center border border-outline-variant/10">
              <h2 className="text-3xl font-headline font-bold text-primary mb-6 italic">A Legacy of Excellence</h2>
              <p className="text-on-surface-variant leading-relaxed text-lg">
                The Central Campus of Bandos Panha stands as a beacon of modern education in Cambodia. Established to cultivate the next generation of global citizens, this facility merges heritage architecture with cutting-edge learning technology to create an environment where intellectual curiosity thrives.
              </p>
            </div>
            
            {/* Quick Stats */}
            <div className="p-10 bg-primary text-white rounded-3xl flex flex-col justify-between shadow-xl">
              <Users className="w-10 h-10 text-secondary-container mb-8" />
              <div>
                <div className="text-5xl font-bold mb-1">1,200+</div>
                <div className="text-emerald-100 text-sm uppercase tracking-widest font-bold">Student Capacity</div>
              </div>
            </div>
            
            <div className="p-10 bg-secondary-container text-on-secondary-container rounded-3xl flex flex-col justify-between shadow-lg">
              <GraduationCap className="w-10 h-10 mb-8" />
              <div>
                <div className="text-5xl font-bold mb-1">K-12</div>
                <div className="text-on-secondary-fixed-variant text-sm uppercase tracking-widest font-bold">Grade Levels</div>
              </div>
            </div>

            {/* Facilities Highlight */}
            <div className="md:col-span-2 grid grid-cols-2 gap-6">
              <div className="p-8 bg-surface-container-highest/50 rounded-3xl border border-outline-variant/10 hover:bg-surface-container-highest transition-colors group">
                <Beaker className="text-primary mb-4 w-8 h-8 group-hover:scale-110 transition-transform" />
                <h4 className="font-headline font-bold text-primary text-lg mb-2">Modern Labs</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">4 specialized STEM and computer science facilities.</p>
              </div>
              <div className="p-8 bg-surface-container-highest/50 rounded-3xl border border-outline-variant/10 hover:bg-surface-container-highest transition-colors group">
                <BookOpen className="text-primary mb-4 w-8 h-8 group-hover:scale-110 transition-transform" />
                <h4 className="font-headline font-bold text-primary text-lg mb-2">Grand Library</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">Over 20,000 physical and digital resources.</p>
              </div>
            </div>

            {/* Contact Info */}
            <div className="md:col-span-2 p-12 bg-white rounded-3xl shadow-sm flex flex-col justify-center border border-surface-container-high">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-secondary mb-4">Admissions Inquiry</h4>
                  <p className="font-bold text-2xl text-primary">+855 23 999 888</p>
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-secondary mb-4">Visit Hours</h4>
                  <p className="font-bold text-2xl text-primary">Mon - Sat: 8AM - 5PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Pathways */}
      <section className="py-24 bg-surface-container-low/50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary mb-6 italic">Academic Pathways</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto text-lg leading-relaxed">A trilingual curriculum designed to empower students with local cultural roots and a global perspective.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {academicPathways.map((path, idx) => (
              <div 
                key={idx} 
                className={`bg-white p-10 rounded-3xl border-b-8 ${path.color} group hover:-translate-y-3 transition-all duration-500 shadow-sm hover:shadow-2xl`}
              >
                <div className={`${path.bgColor} w-16 h-16 rounded-2xl flex items-center justify-center mb-8 ${path.textColor} group-hover:scale-110 transition-transform duration-500`}>
                  {path.icon}
                </div>
                <h3 className={`text-2xl font-headline font-bold mb-4 italic ${path.textColor}`}>{path.title}</h3>
                <p className="text-on-surface-variant leading-relaxed mb-8 text-lg">{path.desc}</p>
                <div className="flex flex-wrap gap-3">
                  {path.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-[10px] font-bold bg-surface-container-low text-on-surface-variant px-4 py-1.5 rounded-full uppercase tracking-widest">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Environment */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col lg:flex-row gap-20 items-center mb-24">
            <div className="flex-1">
              <span className="text-secondary font-bold tracking-[0.3em] uppercase text-sm mb-6 block">The Atmosphere</span>
              <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary mb-8 italic leading-tight">The Atmosphere of Discovery</h2>
              <p className="text-xl text-on-surface-variant leading-relaxed mb-10">
                At Central Campus, we believe the environment is the "third teacher." Our spaces are designed to be airy, flooded with natural light, and filled with collaborative zones that encourage students to step outside the classroom and explore their interests.
              </p>
              <ul className="space-y-6">
                <li className="flex items-start gap-5 group">
                  <div className="mt-1 bg-secondary/10 p-1.5 rounded-full group-hover:bg-secondary/20 transition-colors">
                    <CheckCircle2 className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-headline font-bold text-on-surface text-xl">Integrated Green Spaces</h4>
                    <p className="text-on-surface-variant leading-relaxed">Outdoor learning pavilions nestled within botanical gardens.</p>
                  </div>
                </li>
                <li className="flex items-start gap-5 group">
                  <div className="mt-1 bg-secondary/10 p-1.5 rounded-full group-hover:bg-secondary/20 transition-colors">
                    <CheckCircle2 className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-headline font-bold text-on-surface text-xl">Digital Integration</h4>
                    <p className="text-on-surface-variant leading-relaxed">Campus-wide high-speed connectivity and interactive smart displays.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="flex-1 w-full">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-[32px] overflow-hidden aspect-square shadow-lg">
                  <img 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuChLuG_U7xuo5L2yHx2b5t26yFJBdHS8uNhInJND7avV5qg1kG48KgQcvs911wRU5EzuLW-OJVyjTlgqZpLFbmtq3hVEhWMZGTmy5Jl0shfeKz9tsfbMjwMS0AVIOzSXBWEWiCs1jsKSwAhTD6qhbRZT5oi-CGMhmiyFSzAuOd8dpbv3u2zzPTGU5L0BHQ3lSp0cRYfadn62j-J9H0tW3gl35nN0Ens_y1TZWgi3YlBFhuWEZ-KsRn2UuOE1qnhANPK1lgu8rFJXgE"
                    alt="Classroom"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="rounded-[32px] overflow-hidden aspect-[3/4] shadow-lg">
                  <img 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2X_lM-uXU14pLx1IcAfL9dWcZ4pwGW2aB5YVY3yeuykwS8VtnIeSvMdnVUhzpJ_Ng62H8qAX_QtY2ZhQbHqojlCWxb2LhqT9lr0ZMtYiWy4hMvjqU5k_-z56UHAGoanYeMO5AAAkQdFMYD8r7Flh0ETV7Szy5xrm_mRqEsv1ecpfG-iVgwUFUtNNpnDs-kTnekfL-rSxFRTDbK2LIF1SCu9bVzVI_zBofkuxYODFnEKNIDYhy_Qkib55pR1ECmWC_dJ7qcfGVJR4"
                    alt="Playground"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="rounded-[32px] overflow-hidden aspect-[16/9] col-span-2 shadow-xl">
                  <img 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGR-htnYdGYcIGUH5_Khi6loSHBLX9l5xfgmXu2yInuyrVBp6PjdsWn4PBLynUrfT1JayHRAF3mGXZjeifYtZ7-S570ptLCoGt-RgTeWpOBXQmB1ZXNydWmtwHiAYjNaIk5koMYKytgZRU1Jv3AS0FhedfLsC4Lx4fQaeqgPBpm34WOXQkTiwFtgBmhavjbEoX3S-4td4gn6CYmnuL1AsUp2MjzbX6Ez_aY5yX9Vt7ou3aU_fhcLsLX_wib6nljNeM3vqYLJXN5yI"
                    alt="Library"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {smallHighlights.map((item, idx) => (
              <div key={idx} className="p-10 border border-outline-variant/20 rounded-3xl hover:bg-surface-container-low transition-all group">
                <div className="text-secondary mb-6 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h4 className="font-headline font-bold text-primary text-xl mb-3">{item.title}</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Campuses */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <h3 className="text-3xl font-headline font-bold text-primary mb-12 italic">Other Locations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <a className="group block relative h-64 rounded-[32px] overflow-hidden shadow-xl" href="#">
              <img 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoE6sfp9z_h0gBFoQD-EcjOJuwBTj-DI6nKebdQJVPr0dbZADe8Vrz_p0mOAZwHoT_0MuST2isKIijG8ghPzeBb6DtuUERwwCymdrkxIyP18qUo0ir-1Ym2BmfWo8Cc0iI1uTnAHAq7nbNAB87Idq7cAcnWK2Saqlgjp2Rx79rFG1YmEguJZjIlELqta-tMDlzUoBAPmDdwYL0ZAmf8W6C_1VlwtLgCyAYrNs8YADEPPfLhS-tz2x8aXYA6WM_huHXm-uKeAZqto0"
                alt="Chbar Ampov Campus"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent"></div>
              <div className="absolute bottom-10 left-10">
                <h4 className="text-white text-3xl font-headline font-bold mb-2 italic">Chbar Ampov Campus</h4>
                <p className="text-emerald-100 text-lg font-light">Focused on Early Childhood Development</p>
              </div>
              <div className="absolute bottom-10 right-10 bg-white/20 backdrop-blur-md p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
                <ArrowRight className="text-white w-6 h-6" />
              </div>
            </a>
            <a className="group block relative h-64 rounded-[32px] overflow-hidden shadow-xl" href="#">
              <img 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0TdXeSyBBcW8kQRFJsKRf8b19riYMa41dZSLbs6mujmWWPmXB5DWwvEoAhK6PGy7DDGL7B5U951ugRJyvUU87rXfL-tdshNwJzw3XYfDqSaeYK5C8vOJtd-U8ZjKyRAWrRiujB2kSseMFARbUOiN4K8LJrJ3nurP-DEdXuQk25OXcuHbNy-O38ijXZ_TG-YFwz8L03SmhsM-qZMYZIUTwRCjxC2prLZqqX6LBpxFO0vKwWoT7y05jZoYYd3ns4TdGuzv019vOSmQ"
                alt="Sen Sok Campus"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent"></div>
              <div className="absolute bottom-10 left-10">
                <h4 className="text-white text-3xl font-headline font-bold mb-2 italic">Sen Sok Campus</h4>
                <p className="text-emerald-100 text-lg font-light">International High School Excellence</p>
              </div>
              <div className="absolute bottom-10 right-10 bg-white/20 backdrop-blur-md p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
                <ArrowRight className="text-white w-6 h-6" />
              </div>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
