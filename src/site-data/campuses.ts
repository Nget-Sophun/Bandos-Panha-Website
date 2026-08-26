export type Campus = {
  slug: string;
  id: number;
  name: string;
  label: string;
  location: string;
  address: string;
  phone: string;
  description: string;
  image: string;
  badge: string;
  capacity: string;
  grades: string;
  labs: string;
  resources: string;
  focus: string;
};

export const campuses: Campus[] = [
  {
    slug: 'campus-1',
    id: 1,
    name: 'Campus 1 - Chbar Ampov',
    label: 'Main Campus',
    location: 'Phnom Penh',
    address: 'Chbar Ampov, Phnom Penh',
    phone: '+855 23 999 888',
    description:
      'Our flagship campus serves as the hub of our academic community, featuring STEM laboratories, a theater, and expansive athletic facilities.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAkXasLvwGuTht33jlKS4Rg_h4miJ3IllI4pVj3cuKGTpWF0x87RKl7IdsDVZRmzlxKAb-yClM7DPFMl3Nm94yrZgAoHGw7qvtQE6oSa3e0Qtgv_pSygqx9Fs_bpvN8nm48-vcvGQQQxjMQS8xJrgWVp6Labi_644W6fgX222X3sx5l2i8_ufRMRNRcs48lVGx0aJ8iOKCBM8wIA0lNG_myWD6BRf2CyPC-wDLnJwjoUvuWymOzZnWCLodqmnf5K0IKYRIkZZ3APK4',
    badge: 'Our Flagship Location',
    capacity: '1,200+',
    grades: 'K-12',
    labs: 'Robotics & Chemistry',
    resources: '50,000+ Titles',
    focus: 'Flagship academic community with advanced facilities',
  },
  {
    slug: 'campus-2',
    id: 2,
    name: 'Campus 2 - Toul Kork',
    label: 'Toul Kork Campus',
    location: 'Phnom Penh',
    address: 'Toul Kork, Phnom Penh',
    phone: '+855 23 888 111',
    description:
      'Located in the heart of the educational district, providing easy access for families in central Phnom Penh.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuALQ4eitGW4cYcZBdAOl3Zecpj3gHvhmFkHm-wPP_teDBC1cUtRcK3MiAccc_6NTmpPQvbVpjqWntaSyhw3A6VOpFWDbz0QPpqrtRuJWCvM9tIZK-mAJLLOJcGSlB8nZhla8Rf_1_XktBqGfsbw3mtYMo91jckcDOcxXb6I_T6MOaC6S33BmqPDs_J6YSg6IAuyEwyN92yxN_6m_mby_iTDMJ2Dv0aKiuZYRX4evsB1LmHR3hgHxsDzF_yOLTHULXmKrrec76a-ZIQ',
    badge: 'Central Phnom Penh',
    capacity: '900+',
    grades: 'K-12',
    labs: 'Science & ICT',
    resources: 'Multilingual library',
    focus: 'Accessible learning in a central city location',
  },
  {
    slug: 'campus-3',
    id: 3,
    name: 'Campus 3 - Siem Reap Central',
    label: 'Siem Reap Campus',
    location: 'Siem Reap',
    address: 'Siem Reap Central, Siem Reap',
    phone: '+855 63 888 333',
    description:
      "Our Northern flagship campus blending modern education with Cambodia's cultural heritage.",
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBeh7MiukguvdoFONZR7f4-GiD6dW7YNdPLfAob927oGaMOWnceji0xNHYkwvGX3_k37aRTFQwN3oeijoo0rB9p9cG66YAO08gCWsNt05CFdqiFuNinOocl-6LXTwU5H3aXSCNm5Z-CDhUOLtmA-AkUQtBCym_V3z4q7HO_Lu3UNl74t-P0qLEF3o0LF2Az5VvThMFHHuHHoUMWKKma4SDx53QvT1vMpJ_4HRtN82-1rjAZLD_qEd7teAeDK7p941MpWbjUHpJv8KQ',
    badge: 'Northern Flagship',
    capacity: '800+',
    grades: 'K-12',
    labs: 'STEM studios',
    resources: 'Culture labs',
    focus: 'Modern learning rooted in Cambodian heritage',
  },
  {
    slug: 'campus-4',
    id: 4,
    name: 'Campus 4 - Boeung Keng Kang',
    label: 'BKK Campus',
    location: 'Phnom Penh',
    address: 'Boeung Keng Kang, Phnom Penh',
    phone: '+855 23 888 222',
    description:
      'Focusing on early childhood and primary education in a boutique, high-security setting.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCVuU4hy-2B7zkljeYJI11Hxbsr86RSwc0E_LvNa9gpJPyZgS5nqvXivL5jPCD2hfH0fTJm79c1PmH0uUtupGpG0utwOr36s2SFU4ej0x4mi4xs9zKKF2aYIyRTgZKRKrQAPQze_H4t5O6pH7pOgHgOYTcXn1a93YGZdeCSMRiJY4fwl-66IdOnxWKBkFPmkNpPsAHYRStt55545LAVmiAiedvljwWYN3siW0my4FWXRuxvTvx2-eoj8mUg-q3FNiJhp_6XMUjyP7E',
    badge: 'Early Learning Focus',
    capacity: '600+',
    grades: 'K-6',
    labs: 'Creative labs',
    resources: 'Primary resource center',
    focus: 'Early childhood and primary education',
  },
  {
    slug: 'campus-5',
    id: 5,
    name: 'Campus 5 - Battambang Town',
    label: 'Battambang Campus',
    location: 'Battambang',
    address: 'Battambang Town, Battambang',
    phone: '+855 53 888 444',
    description:
      'The leading provider of international standard education in Northwest Cambodia.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDrnOzr9KWZnlD1qqvEzMYWUdgfZCmyNPvV6PE8yE_lqkCDcnZ5q5gRAMTIvJxu_iVnVK1ttqxD1FNHubafGET_udXWcMscjk9HjS1ffdcTobEuS7ACHfWxP3lfaIy_vKMo2fDN0mymvB3EwZlV71ugylrHFfNXe7C7CYmK4pE1VzVc8K521G8gDpzh8MKkDLYxqq1h7vpxHC4UH6ZYGLN5EwLYPsix7Fr1Md2QvM-e1OJhRhWqHKzU5DhqDrjQNuNqY6eB9oNswUA',
    badge: 'Northwest Cambodia',
    capacity: '700+',
    grades: 'K-12',
    labs: 'Applied science',
    resources: 'Regional library',
    focus: 'International-standard education for Northwest Cambodia',
  },
  {
    slug: 'campus-6',
    id: 6,
    name: 'Campus 6 - Sen Sok',
    label: 'Sen Sok Campus',
    location: 'Phnom Penh',
    address: 'Sen Sok, Phnom Penh',
    phone: '+855 23 666 777',
    description:
      'Our newest facility featuring expansive outdoor sports complexes and aquatic centers.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAAggMAtC4yK0nXW2DbaEC7Kgt3wnYI62u7m0pTrPQfgcWy7NiqfAf-UiDvIEgB9Ktk_UhaWSRuei48MHqZtmonzGwrplkONnN9ptsV7RZvMwYIkX-iMlZMsxm5EJXbW00lrkOCMHmDR9susXmbsZw03ZC1ZHJ0G0OflHJFlGy3KqbNwj_XjF1oMDSg3XLon21nu3eL9pOUyElaL8B-YIBvBZcnRFS7sHjw4M4G1jjIxJJE1Jm-kYmCNVpzcSG1dWakmKmwLV3HzUM',
    badge: 'Sports & Wellness',
    capacity: '850+',
    grades: 'K-12',
    labs: 'Wellness labs',
    resources: 'Sports complex',
    focus: 'Outdoor sports and wellness facilities',
  },
  {
    slug: 'campus-7',
    id: 7,
    name: 'Campus 7 - Russey Keo',
    label: 'Russey Keo Campus',
    location: 'Phnom Penh',
    address: 'Russey Keo, Phnom Penh',
    phone: '+855 23 666 777',
    description:
      'An eco-forward campus designed to foster environmental awareness among students.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCpvwPBf9K_x-G_VpSnkA8Yjgv0twhNB6I7QFJhOzY3vpLTueARXd5CpFufUAN9nn9iCChxWQb69-YKqlUZpRancslBw8zrq0pE0_IfFRDaceQQltgbQ1s-Mt1ociGdTudI3BuZYeJfCbwYdjmxVeHNDTMxwSE1tucMbdVrFKcCHXebdqsksygMJVnRiGiK8vR4Eb1gXY5X_H01bgIPnAXSKiqLCr13enh0X2R50YHIsrSknvNRQCIenhMdXgw4leP3HUoJfxGnaWA',
    badge: 'Eco-Forward Campus',
    capacity: '650+',
    grades: 'K-12',
    labs: 'Environmental studies',
    resources: 'Green learning spaces',
    focus: 'Environmental awareness and community learning',
  },
  {
    slug: 'campus-8',
    id: 8,
    name: 'Campus 8 - Steung Meanchey',
    label: 'Steung Meanchey Campus',
    location: 'Phnom Penh',
    address: 'Steung Meanchey, Phnom Penh',
    phone: '+855 23 111 222',
    description:
      'Dedicated to providing high-quality bilingual elementary education in a vibrant urban setting.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD-g6H_qM4hI5oKzV9Rz4M_S6N-L5x-IuI4lqC-p9N5mI7u9_iI7M4uI5l6N_uI7L5M4uI5l6N_uI7L5M4uI5l6',
    badge: 'Bilingual Elementary',
    capacity: '550+',
    grades: 'K-6',
    labs: 'Language labs',
    resources: 'Elementary library',
    focus: 'Bilingual elementary education',
  },
  {
    slug: 'campus-9',
    id: 9,
    name: 'Campus 9 - Chroy Changvar',
    label: 'Chroy Changvar Campus',
    location: 'Phnom Penh',
    address: 'Chroy Changvar, Phnom Penh',
    phone: '+855 23 111 222',
    description:
      'Our riverside campus offering breathtaking views and a tranquil learning environment for secondary students.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD-h7I_qM4hI5oKzV9Rz4M_S6N-L5x-IuI4lqC-p9N5mI7u9_iI7M4uI5l6N_uI7L5M4uI5l6N_uI7L5M4uI5l6',
    badge: 'Riverside Campus',
    capacity: '750+',
    grades: 'G7-G12',
    labs: 'Secondary science',
    resources: 'Research center',
    focus: 'Tranquil secondary learning environment',
  },
];

export function getCampusBySlug(slug: string) {
  return campuses.find((campus) => campus.slug === slug);
}

export function getRelatedCampuses(slug: string, count = 2) {
  return campuses.filter((campus) => campus.slug !== slug).slice(0, count);
}
