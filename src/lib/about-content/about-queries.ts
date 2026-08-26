import { ContentStatus, MediaStatus, type Prisma } from '../../../generated/prisma/client';
import { prisma } from '@/lib/db';
import { textFromJson } from './about-validation';

export const governmentStaffDisplaySettingKey = 'about.government_staff_display';
export const awardCertificationPageSettingKey = 'about.award_certification_page';
export const policiesPageSettingKey = 'about.policies_page';

export type GovernmentStaffDisplayConfig = {
  heroTitle: string;
  heroDescription: string;
  heroImageId: string | null;
  featuredStaffIds: string[];
  leadershipStaffIds: string[];
  teachingStaffIds: string[];
};

export type GovernmentStaffPageData = {
  config: GovernmentStaffDisplayConfig;
  heroImage: PublicPageImage;
  featuredStaff: PublicStaffProfile[];
  departmentLeadership: PublicStaffProfile[];
  teachingStaff: PublicStaffProfile[];
  supportStaff: PublicStaffProfile[];
};

export type AwardCertificationPillar = {
  iconKey: 'book' | 'globe' | 'activity';
  iconImageId: string | null;
  iconImage?: PublicPageImage | null;
  title: string;
  description: string;
  items: string[];
};

export type AwardCertificationCertification = {
  iconKey: 'gavel' | 'award' | 'medal';
  iconImageId: string | null;
  iconImage?: PublicPageImage | null;
  title: string;
};

export type AwardCertificationMilestone = {
  year: string;
  title: string;
  description: string;
};

export type AwardCertificationPageConfig = {
  heroEyebrow: string;
  heroTitle: string;
  heroDescription: string;
  introTitle: string;
  introDescription: string;
  campusMetricValue: string;
  campusMetricLabel: string;
  excellenceMetricValue: string;
  excellenceMetricLabel: string;
  introImageId: string | null;
  introBadgeTitle: string;
  introBadgeDescription: string;
  featuredTitle: string;
  featuredDescription: string;
  featuredAwardIds: string[];
  pillarsTitle: string;
  pillarsDescription: string;
  pillars: AwardCertificationPillar[];
  certificationsTitle: string;
  certifications: AwardCertificationCertification[];
  milestonesTitle: string;
  milestones: AwardCertificationMilestone[];
  galleryTitle: string;
  galleryImageIds: (string | null)[];
  ctaTitle: string;
  ctaDescription: string;
  primaryCtaLabel: string;
  primaryCtaUrl: string;
  secondaryCtaLabel: string;
  secondaryCtaUrl: string;
};

export type AwardCertificationPageData = {
  config: AwardCertificationPageConfig;
  featuredAwards: PublicAward[];
  introImage: PublicPageImage;
  galleryImages: PublicPageImage[];
};

export type PublicPageImage = {
  url: string;
  alt: string;
};

export type PublicPageDocument = {
  label: string;
  url: string;
};

export type PoliciesPageIconKey = 'shield' | 'book' | 'verified' | 'gavel' | 'users' | 'file';

export type PoliciesPageIntroBadge = {
  iconKey: PoliciesPageIconKey;
  iconImageId: string | null;
  iconImage?: PublicPageImage | null;
  label: string;
};

export type PoliciesPageFaq = {
  question: string;
  answer: string;
};

export type PoliciesPageSubcategory = {
  title: string;
  description: string;
  documentMediaId: string | null;
  document?: {
    label: string;
    url: string;
  } | null;
};

export type PoliciesPageCategory = {
  title: string;
  subcategories: PoliciesPageSubcategory[];
};

export type PoliciesPageConfig = {
  heroEyebrow: string;
  heroTitle: string;
  heroDescription: string;
  introTitle: string;
  introDescription: string;
  introBadges: PoliciesPageIntroBadge[];
  highlightTitle: string;
  highlightDescription: string;
  highlightIconKey: PoliciesPageIconKey;
  highlightIconImageId: string | null;
  highlightIconImage?: PublicPageImage | null;
  highlightImageId: string | null;
  highlightImage?: PublicPageImage | null;
  secondaryHighlightTitle: string;
  secondaryHighlightDescription: string;
  secondaryHighlightIconKey: PoliciesPageIconKey;
  secondaryHighlightIconImageId: string | null;
  secondaryHighlightIconImage?: PublicPageImage | null;
  generalSectionTitle: string;
  academicSectionTitle: string;
  conductSectionTitle: string;
  privacySectionTitle: string;
  generalPolicyIds: string[];
  academicPolicyIds: string[];
  conductPolicyIds: string[];
  privacyPolicyIds: string[];
  policyCategories: PoliciesPageCategory[];
  documentPolicyIds: string[];
  documentsTitle: string;
  documentsDescription: string;
  faqTitle: string;
  faqs: PoliciesPageFaq[];
  ctaTitle: string;
  ctaDescription: string;
  emailLabel: string;
  contactEmail: string;
  phoneLabel: string;
  contactPhone: string;
};

export type PoliciesPageData = {
  config: PoliciesPageConfig;
  hasSavedConfig: boolean;
};

export const publicStaffInclude = {
  photo: true,
  campus: {
    select: {
      name: true,
      slug: true,
    },
  },
  program: {
    select: {
      name: true,
      slug: true,
    },
  },
} satisfies Prisma.StaffProfileInclude;

export const publicAwardInclude = {
  media: true,
  document: true,
} satisfies Prisma.AwardInclude;

export const publicPolicyInclude = {
  document: true,
} satisfies Prisma.PolicyInclude;

type StaffWithPublicRelations = Prisma.StaffProfileGetPayload<{ include: typeof publicStaffInclude }>;
type AwardWithPublicRelations = Prisma.AwardGetPayload<{ include: typeof publicAwardInclude }>;
type PolicyWithPublicRelations = Prisma.PolicyGetPayload<{ include: typeof publicPolicyInclude }>;

export type PublicStaffProfile = {
  id: string;
  name: string;
  slug: string | null;
  title: string;
  department: string | null;
  staffGroup: string;
  bio: string;
  quote: string | null;
  office: string | null;
  email: string | null;
  phone: string | null;
  showContact: boolean;
  image: string | null;
  imageAlt: string;
  campusName: string | null;
  programName: string | null;
};

export type PublicAward = {
  id: string;
  title: string;
  slug: string | null;
  issuer: string | null;
  awardType: string;
  awardDate: Date | null;
  year: number | null;
  description: string;
  image: string | null;
  imageAlt: string;
  document: {
    label: string;
    url: string;
  } | null;
};

export type PublicPolicy = {
  id: string;
  title: string;
  slug: string;
  policyType: string;
  summary: string | null;
  body: string;
  effectiveDate: Date | null;
  versionLabel: string | null;
  contactEmail: string | null;
  contactPhone: string | null;
  document: {
    label: string;
    url: string;
  } | null;
};

export const fallbackAwardCertificationPageConfig: AwardCertificationPageConfig = {
  heroEyebrow: 'Institutional Excellence',
  heroTitle: 'Award & Certification',
  heroDescription: 'A legacy of academic brilliance, recognized nationwide. Discover the milestones that define our commitment to shaping future leaders.',
  introTitle: 'Commitment to Quality Education',
  introDescription: 'Across our 9 campuses, Bandos Panha upholds unwavering standards of academic excellence. Our certifications are not just plaques; they are testaments to our continuous pursuit of educational innovation and integrity.',
  campusMetricValue: '9',
  campusMetricLabel: 'Campuses',
  excellenceMetricValue: '25+',
  excellenceMetricLabel: 'Years of Excellence',
  introImageId: null,
  introBadgeTitle: 'Nationally Recognized',
  introBadgeDescription: 'Accredited by top educational boards for consistent performance.',
  featuredTitle: 'Featured Recognitions',
  featuredDescription: 'Highlighting our most prestigious institutional awards and state-level accolades.',
  featuredAwardIds: [
    
  ],
  pillarsTitle: 'Pillars of Excellence',
  pillarsDescription: 'Celebrating diverse achievements across key developmental areas.',
  pillars: [
    {
      iconKey: 'book',
      iconImageId: null,
      title: 'Academic Rigor',
      description: 'Consistently ranking among the top institutions for student performance in regional and national academic Olympiads.',
      items: ['Gold Medal, National Math Olympiad', 'Best Science Fair Project Award'],
    },
    {
      iconKey: 'globe',
      iconImageId: null,
      title: 'Cultural Heritage',
      description: 'Preserving and promoting traditional arts, music, and cultural practices through award-winning performances.',
      items: ['1st Place, National Traditional Dance', 'Khmer Literature Excellence Prize'],
    },
    {
      iconKey: 'activity',
      iconImageId: null,
      title: 'Sports Excellence',
      description: 'Fostering physical wellness and team spirit through highly competitive and decorated athletic programs.',
      items: ['Regional Basketball Champions', 'Gold in Inter-School Athletics'],
    },
  ],
  certificationsTitle: 'Official Certifications & Compliance',
  certifications: [
    { iconKey: 'gavel', iconImageId: null, title: 'Ministry of Education Recognized' },
    { iconKey: 'award', iconImageId: null, title: 'ISO 9001:2015 Certified' },
    { iconKey: 'medal', iconImageId: null, title: 'International Academic Standards' },
  ],
  milestonesTitle: 'Legacy of Milestones',
  milestones: [
    {
      year: '1998',
      title: 'Establishment & Early Vision',
      description: 'Founded with a core mission to provide exceptional education, setting the standard for rigorous academic curriculums.',
    },
    {
      year: '2005',
      title: 'First National Recognition',
      description: 'Awarded the Model School status by the Ministry of Education, validating our foundational methods.',
    },
    {
      year: '2012',
      title: 'Campus Expansion',
      description: 'Opened our 5th campus, extending our reach and bringing quality education to broader communities.',
    },
    {
      year: '2018',
      title: 'ISO Certification Achieved',
      description: 'Formalized our operational excellence by achieving international standards in educational management.',
    },
  ],
  galleryTitle: 'Moments of Pride',
  galleryImageIds: [null, null, null],
  ctaTitle: 'Our Promise of Integrity',
  ctaDescription: 'Every award we receive is a reflection of the hard work of our students, the dedication of our faculty, and our unwavering commitment to educational standards. We invite you to be part of this legacy.',
  primaryCtaLabel: 'Start Admission',
  primaryCtaUrl: '/admission',
  secondaryCtaLabel: 'Contact Us',
  secondaryCtaUrl: '/contact',
};

export const fallbackPolicyHighlightImage =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAV59ZNXsOWWnWJr7WYejJ10jNJaxpaZMWoTstFWeppS70mQ547lMDT10cPLTfn4yc5hE_3ZuFO63I7NHF4Ss8PQuxux9XkwVcD0ISwLzOjQLVyPcMQiCoFg1mfFPLG-vuhJBUTWf0HKAV6ZI10cHYgDUDEiMv6AkaC8f6lwIaNSzpJt9sJJLOkyssCpGFkUAa-QhPczfv84GGth-Xs23XpAdqQ8f_4vYZzYreJwgAGX39FS-9zb6MXqoz6CNuDbBv3ECSWOUoLyas';

export const fallbackPoliciesPageConfig: PoliciesPageConfig = {
  heroEyebrow: 'Institutional Integrity',
  heroTitle: 'Policies & Terms of Condition',
  heroDescription: 'Upholding the highest standards of institutional transparency, student welfare, and academic excellence through clearly defined governance and ethical frameworks.',
  introTitle: 'Our Commitment to Standards',
  introDescription: 'At Bandos Panha, we believe that a structured and transparent environment is fundamental to the growth of our students and the integrity of our staff. Our policies are designed to ensure every member of our academic community is treated with dignity and fairness, fostering a professional atmosphere conducive to excellence.',
  introBadges: [
    { iconKey: 'verified', iconImageId: null, label: 'Quality Assurance' },
    { iconKey: 'gavel', iconImageId: null, label: 'Legal Compliance' },
    { iconKey: 'users', iconImageId: null, label: 'Inclusive Community' },
  ],
  highlightTitle: 'Student Safety First',
  highlightDescription: 'We prioritize a safe, secure, and supportive environment for all learners. Our comprehensive safety protocols are reviewed annually by international safety experts.',
  highlightIconKey: 'shield',
  highlightIconImageId: null,
  highlightImageId: null,
  secondaryHighlightTitle: 'Academic Integrity',
  secondaryHighlightDescription: 'Upholding the values of honesty and ethical scholarship in every assignment and examination.',
  secondaryHighlightIconKey: 'book',
  secondaryHighlightIconImageId: null,
  generalSectionTitle: '01. General Terms of Enrollment',
  academicSectionTitle: '02. Academic Performance',
  conductSectionTitle: '03. Student Conduct',
  privacySectionTitle: '04. Privacy Policy',
  generalPolicyIds: [],
  academicPolicyIds: [],
  conductPolicyIds: [],
  privacyPolicyIds: [],
  policyCategories: [
    {
      title: 'General Terms of Enrollment',
      subcategories: [
        {
          title: 'Eligibility and Application',
          description:
            'Admission to Bandos Panha is based on academic merit and character assessment. All applicants must provide authentic documentation. Any falsification of records will lead to immediate disqualification or expulsion without refund.',
          documentMediaId: null,
        },
        {
          title: 'Financial Obligations',
          description:
            'Tuition fees are payable in advance of each semester. Late payments may incur administrative charges. The school reserves the right to suspend educational services if financial obligations are not met within the stipulated grace period.',
          documentMediaId: null,
        },
      ],
    },
    {
      title: 'Academic Performance',
      subcategories: [
        {
          title: 'Grading Standards',
          description:
            'Our grading system follows international benchmarks. Students must maintain a minimum GPA of 2.5 to remain in good academic standing. Periodic assessments are mandatory and cannot be waived.',
          documentMediaId: null,
        },
        {
          title: 'Attendance Requirements',
          description:
            'A minimum attendance of 85% is required for all courses. Absences due to medical reasons must be substantiated with valid certification from a recognized healthcare provider.',
          documentMediaId: null,
        },
      ],
    },
    {
      title: 'Student Conduct',
      subcategories: [
        {
          title: 'Behavioral Expectations',
          description:
            'Students are expected to behave respectfully toward classmates, teachers, staff, and visitors. Conduct that disrupts learning or compromises safety may result in disciplinary action.',
          documentMediaId: null,
        },
        {
          title: 'Disciplinary Review',
          description:
            'Disciplinary matters are reviewed according to school procedures, with decisions based on documented evidence, student welfare, and the integrity of the learning environment.',
          documentMediaId: null,
        },
      ],
    },
    {
      title: 'Privacy Policy',
      subcategories: [
        {
          title: 'Personal Data Protection',
          description:
            'Student and family information is handled with care and used only for educational, administrative, safety, and legal compliance purposes.',
          documentMediaId: null,
        },
        {
          title: 'Records and Communications',
          description:
            'Academic records, communication history, and official documents are maintained securely and shared only with authorized parties or where required by law.',
          documentMediaId: null,
        },
      ],
    },
  ],
  documentPolicyIds: [],
  documentsTitle: 'Official Documentation',
  documentsDescription: 'Download complete versions of our institutional governing documents.',
  faqTitle: 'Common Inquiries',
  faqs: [
    {
      question: 'How often are policies updated?',
      answer: 'Policies are formally reviewed every two academic years by the Board of Directors. However, updates may be made mid-term if required by changes in national education law.',
    },
    {
      question: 'Can I appeal a disciplinary decision?',
      answer: 'Yes, the school maintains an independent Appeals Committee. Students have 10 working days from the date of the decision to file a formal appeal.',
    },
    {
      question: 'Is my personal data shared with third parties?',
      answer: 'We strictly adhere to privacy standards. Data is only shared with governmental educational authorities for accreditation purposes or with your explicit consent.',
    },
  ],
  ctaTitle: 'Policy Clarification',
  ctaDescription: 'If you have questions regarding our legal framework or student conduct codes, our administrative team is here to assist you.',
  emailLabel: 'Email Inquiry',
  contactEmail: 'legal@bandospanha.edu.kh',
  phoneLabel: 'Office Line',
  contactPhone: '+855 (0) 23 888 999',
};

export const emptyGovernmentStaffDisplayConfig: GovernmentStaffDisplayConfig = {
  heroTitle: 'Government & Staff',
  heroDescription: 'Meet the dedicated leaders and educators committed to academic excellence and student character at Bandos Panha.',
  heroImageId: null,
  featuredStaffIds: [],
  leadershipStaffIds: [],
  teachingStaffIds: [],
};

export const fallbackGovernmentStaffHeroImage =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBsQoyJdBNNEGO-itPubI3XwW0ROlie6OFSyhSLZvAIpayk_FtFsgEWU6VkZrX9CLBG9flF67DN4LK-iBm0x4UPkosaEikfYduuSSYH5llGEutZy_n2ThLsbSTwLQKAthP3axv5TpZVCJXgNgaRAz7rMGvA6_da4zbX7zEaH3RSnb9g9SgSHitINVSji43kIM_omJcwq7KWsVZGJ-zdi2fslfjpXPXGb2CLZDODqZbUJS-wllt1ZVeYz7gP58Vu4L_qZiZpG6xMZno';

export const fallbackStaffImage =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAjRg7oEA94hptF8zCOuG_MXLjDaqEMhFe51o-jhyZUKcluPYRyPJ1jGtYBEdSrLsdVG7jfIrVrRE7Ul0wGCwu84zb-tLLry_-78HrkcvZpXBYvAn3oIyt5QyyMeC69wVB77ZxZnprMvkg-fBQmBlymiy3O8An98AgKL5rwVXylR13jHRW_PidjLBe6zXVj_vA2oZfNCt2xvdIUop48pCkjOB9Y-KpMIgczA3IIEma1QpAiX_sRMu9vAt2WdT9db2F5bdUkHeDTSK5I';

export const fallbackAwardImage =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAFSpll4L1HYIebZUOo-Tmz0EDYDHYORbyjp1-vjc20J35qmNdr9WzRsTFCJC5WxiRiPb5K7a3mqE38Eroooy7-alSsHOPn8UrwMEzivR5rOEepz0m5q__kW2AD2TDCXwVvReDL-dW2qUs5wgG9BzrMyqdHgPZsJWOiD3EED9AaHe1AV0r9fGl5Grax8JFbjjInD0eCiizz03JULlQ0ZyOTMOAD_fQP8fmuW8IXpWgB5GlkZs5F917eKqQIGBAEoKFNKr_k-mVG4FA';

export const fallbackAwardIntroImage =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA9Wyb-V7LkkHKGBTXAkughiTw7r7cYd3KJsnOwXVe3t8_8RkO_PdCuVpD6oOZWyYul_wrb8DJ9C9Ooj22U91Kk1zkmCxgWdxLs_qcH5coJflybuVkmps3C1Z9oeeCxJlt8GwfM_xu1yp4d1-wPAz6Z56DA68zsAYZu0Lz-t4mtOu04fKV7v2f-fB9GJdL3tiNuOkb7e6aFlcaDADFv6lFcz_v2oZ-W7cQ8f_I1ZRtAEBjj4vc50xBemem_sHiv-YnwBb2mJVB4Ctk';

export const fallbackAwardGalleryImages: PublicPageImage[] = [
  {
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFZRFhtONd49WfJzvzS3og-FYvG3aPXNBj9c9_CKUxkjPuJ_WQsbJ5N_ZVUpNLrSDWbAwV8mi26Lt06iW0TkgBmZ18A93-nSg8sboEUDFUoAmen5OCJyhh1VunmN4VDp3XoOEqTaN4XZCYUQXMWlz0miTKXVFrXKj6DKYKN_zmotMDSMy6agb9baxtHXdko0ps89RVf4p10Kv0Lh-QKL0aU_vwi4bNGNNFEnuIgEqsXIZtFDKiU4u48LfDCN_p5V2jgI1kHSqWM1I',
    alt: 'Students with medals',
  },
  {
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCgFdjZkrqybKL4X41j0UhMGHQVh5Ij0mtG3-GUTS4Br0pame1gBzLc5G9RE3lJ8BGnqTEdodXdyq_70NSsP80t34u5DPDLCXEmarOKySXl33EuS7xs7dzjI11VyLhns-l41wlng9GXR2rViDUYdhSUwUJyVucwumsfydFjuE4Y4e2n9YxXXMxvivfCDSzLvsVvv7ipIlh550scDz8BjNXGUFOMdh0gtgw3wRvmIqXGpAwUPI8xpPkEbg67_8wwIioaB9m7tYG9VzE',
    alt: 'Certificate display',
  },
  {
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArNWTNfBPlXmYKeVlJR5dZ1FqHzSxFhmK0xkzEsTWKfahowQizwoGGWV25I4rQ3AxDmUH8Z4anxBr4D57IMQHijvmIfRvUP3GJcfCfXkq8cCHZhS_t3Kg4rC88MjwDzIivXFmqYluoqNirLM2A8qgbNIufCDy7OLiNyRtdw6G0bsHUrbbOKdZx1ZX2_lxPhwwqujrbjVmeQ01scKvBWvEjS7VMktVSO6F6j2GnN9eYu0gPk2kw5_d1-MY3ek8qEXUqUJYjr7LD2ZM',
    alt: 'Graduation ceremony',
  },
];

function toPublicStaff(profile: StaffWithPublicRelations): PublicStaffProfile {
  const photo = profile.photo?.status === MediaStatus.APPROVED ? profile.photo : null;

  return {
    id: profile.id,
    name: profile.name,
    slug: profile.slug,
    title: profile.title,
    department: profile.department,
    staffGroup: profile.staffGroup,
    bio: textFromJson(profile.bio),
    quote: profile.quote,
    office: profile.office,
    email: profile.showContact ? profile.email : null,
    phone: profile.showContact ? profile.phone : null,
    showContact: profile.showContact,
    image: photo?.url ?? fallbackStaffImage,
    imageAlt: photo?.altText ?? photo?.displayName ?? profile.name,
    campusName: profile.campus?.name ?? null,
    programName: profile.program?.name ?? null,
  };
}

function toPublicAward(award: AwardWithPublicRelations): PublicAward {
  const image = award.media?.status === MediaStatus.APPROVED ? award.media : null;
  const document = award.document?.status === MediaStatus.APPROVED ? award.document : null;

  return {
    id: award.id,
    title: award.title,
    slug: award.slug,
    issuer: award.issuer,
    awardType: award.awardType,
    awardDate: award.awardDate,
    year: award.year,
    description: textFromJson(award.description),
    image: image?.url ?? fallbackAwardImage,
    imageAlt: image?.altText ?? image?.displayName ?? award.title,
    document: document
      ? {
          label: document.displayName ?? document.fileName,
          url: document.url,
        }
      : null,
  };
}

function toPublicPolicy(policy: PolicyWithPublicRelations): PublicPolicy {
  const document = policy.document?.status === MediaStatus.APPROVED ? policy.document : null;

  return {
    id: policy.id,
    title: policy.title,
    slug: policy.slug,
    policyType: policy.policyType,
    summary: policy.summary,
    body: textFromJson(policy.body),
    effectiveDate: policy.effectiveDate,
    versionLabel: policy.versionLabel,
    contactEmail: policy.contactEmail,
    contactPhone: policy.contactPhone,
    document: document
      ? {
          label: document.displayName ?? document.fileName,
          url: document.url,
        }
      : null,
  };
}

function uniqueStrings(values: unknown) {
  if (!Array.isArray(values)) {
    return [];
  }

  return Array.from(new Set(values.filter((value): value is string => typeof value === 'string' && value.length > 0)));
}

function stringValue(record: Record<string, unknown>, key: string, fallback: string) {
  const value = record[key];
  return typeof value === 'string' ? value : fallback;
}

function nullableStringValue(record: Record<string, unknown>, key: string) {
  const value = record[key];
  return typeof value === 'string' && value.length > 0 ? value : null;
}

function safePillarIconKey(value: unknown, fallback: AwardCertificationPillar['iconKey']) {
  return value === 'globe' || value === 'activity' || value === 'book' ? value : fallback;
}

function safeCertificationIconKey(value: unknown, fallback: AwardCertificationCertification['iconKey']) {
  return value === 'award' || value === 'medal' || value === 'gavel' ? value : fallback;
}

function safePoliciesIconKey(value: unknown, fallback: PoliciesPageIconKey): PoliciesPageIconKey {
  return value === 'shield' || value === 'book' || value === 'verified' || value === 'gavel' || value === 'users' || value === 'file'
    ? value
    : fallback;
}

function parsePillars(value: unknown) {
  if (!Array.isArray(value)) {
    return fallbackAwardCertificationPageConfig.pillars;
  }

  const parsed = value
    .map((item, index) => {
      if (!item || typeof item !== 'object') {
        return null;
      }

      const record = item as Record<string, unknown>;
      const fallback = fallbackAwardCertificationPageConfig.pillars[index] ?? fallbackAwardCertificationPageConfig.pillars[0];

      return {
        iconKey: safePillarIconKey(record.iconKey, fallback.iconKey),
        iconImageId: nullableStringValue(record, 'iconImageId'),
        title: stringValue(record, 'title', fallback.title),
        description: stringValue(record, 'description', fallback.description),
        items: uniqueStrings(record.items).slice(0, 4),
      };
    })
    .filter((item): item is AwardCertificationPillar => Boolean(item?.title));

  return parsed.length ? parsed : fallbackAwardCertificationPageConfig.pillars;
}

function parseCertifications(value: unknown) {
  if (!Array.isArray(value)) {
    return fallbackAwardCertificationPageConfig.certifications;
  }

  const parsed = value
    .map((item, index) => {
      if (!item || typeof item !== 'object') {
        return null;
      }

      const record = item as Record<string, unknown>;
      const fallback = fallbackAwardCertificationPageConfig.certifications[index] ?? fallbackAwardCertificationPageConfig.certifications[0];

      return {
        iconKey: safeCertificationIconKey(record.iconKey, fallback.iconKey),
        iconImageId: nullableStringValue(record, 'iconImageId'),
        title: stringValue(record, 'title', fallback.title),
      };
    })
    .filter((item): item is AwardCertificationCertification => Boolean(item?.title));

  return parsed.length ? parsed : fallbackAwardCertificationPageConfig.certifications;
}

function parseMilestones(value: unknown) {
  if (!Array.isArray(value)) {
    return fallbackAwardCertificationPageConfig.milestones;
  }

  const parsed = value
    .map((item, index) => {
      if (!item || typeof item !== 'object') {
        return null;
      }

      const record = item as Record<string, unknown>;
      const fallback = fallbackAwardCertificationPageConfig.milestones[index] ?? fallbackAwardCertificationPageConfig.milestones[0];

      return {
        year: stringValue(record, 'year', fallback.year),
        title: stringValue(record, 'title', fallback.title),
        description: stringValue(record, 'description', fallback.description),
      };
    })
    .filter((item): item is AwardCertificationMilestone => Boolean(item?.year && item.title));

  return parsed.length ? parsed : fallbackAwardCertificationPageConfig.milestones;
}

function parseGalleryImageIds(value: unknown) {
  if (!Array.isArray(value)) {
    return fallbackAwardCertificationPageConfig.galleryImageIds;
  }

  return value.map((item) => (typeof item === 'string' && item.length > 0 ? item : null));
}

function parsePolicyIntroBadges(value: unknown) {
  if (!Array.isArray(value)) {
    return fallbackPoliciesPageConfig.introBadges;
  }

  const parsed = value
    .map((item, index) => {
      if (!item || typeof item !== 'object') {
        return null;
      }

      const record = item as Record<string, unknown>;
      const fallback = fallbackPoliciesPageConfig.introBadges[index] ?? fallbackPoliciesPageConfig.introBadges[0];

      return {
        iconKey: safePoliciesIconKey(record.iconKey, fallback.iconKey),
        iconImageId: nullableStringValue(record, 'iconImageId'),
        label: stringValue(record, 'label', fallback.label),
      };
    })
    .filter((item): item is PoliciesPageIntroBadge => Boolean(item?.label));

  return parsed.length ? parsed : fallbackPoliciesPageConfig.introBadges;
}

function parsePolicyFaqs(value: unknown) {
  if (!Array.isArray(value)) {
    return fallbackPoliciesPageConfig.faqs;
  }

  const parsed = value
    .map((item, index) => {
      if (!item || typeof item !== 'object') {
        return null;
      }

      const record = item as Record<string, unknown>;
      const fallback = fallbackPoliciesPageConfig.faqs[index] ?? fallbackPoliciesPageConfig.faqs[0];

      return {
        question: stringValue(record, 'question', fallback.question),
        answer: stringValue(record, 'answer', fallback.answer),
      };
    })
    .filter((item): item is PoliciesPageFaq => Boolean(item?.question && item.answer));

  return parsed.length ? parsed : fallbackPoliciesPageConfig.faqs;
}

function parsePolicyCategories(value: unknown): PoliciesPageCategory[] {
  if (!Array.isArray(value)) {
    return fallbackPoliciesPageConfig.policyCategories;
  }

  const parsed = value
    .map((item, index) => {
      if (!item || typeof item !== 'object') {
        return null;
      }

      const record = item as Record<string, unknown>;
      const fallback = fallbackPoliciesPageConfig.policyCategories[index] ?? fallbackPoliciesPageConfig.policyCategories[0];
      const subcategories = Array.isArray(record.subcategories)
        ? record.subcategories
            .map((subcategory, subcategoryIndex) => {
              if (!subcategory || typeof subcategory !== 'object') {
                return null;
              }

              const subcategoryRecord = subcategory as Record<string, unknown>;
              const subcategoryFallback = fallback.subcategories[subcategoryIndex] ?? fallback.subcategories[0];

              return {
                title: stringValue(subcategoryRecord, 'title', subcategoryFallback?.title ?? ''),
                description: stringValue(subcategoryRecord, 'description', subcategoryFallback?.description ?? ''),
                documentMediaId: nullableStringValue(subcategoryRecord, 'documentMediaId'),
              };
            })
            .filter((subcategory): subcategory is PoliciesPageSubcategory => Boolean(subcategory?.title && subcategory.description))
        : fallback.subcategories;

      return {
        title: stringValue(record, 'title', fallback.title),
        subcategories,
      };
    })
    .filter((item): item is PoliciesPageCategory => Boolean(item?.title && item.subcategories.length > 0));

  return parsed.length ? parsed : fallbackPoliciesPageConfig.policyCategories;
}

export function parsePoliciesPageConfig(value: unknown): PoliciesPageConfig {
  if (!value || typeof value !== 'object') {
    return fallbackPoliciesPageConfig;
  }

  const record = value as Record<string, unknown>;

  return {
    heroEyebrow: stringValue(record, 'heroEyebrow', fallbackPoliciesPageConfig.heroEyebrow),
    heroTitle: stringValue(record, 'heroTitle', fallbackPoliciesPageConfig.heroTitle),
    heroDescription: stringValue(record, 'heroDescription', fallbackPoliciesPageConfig.heroDescription),
    introTitle: stringValue(record, 'introTitle', fallbackPoliciesPageConfig.introTitle),
    introDescription: stringValue(record, 'introDescription', fallbackPoliciesPageConfig.introDescription),
    introBadges: parsePolicyIntroBadges(record.introBadges),
    highlightTitle: stringValue(record, 'highlightTitle', fallbackPoliciesPageConfig.highlightTitle),
    highlightDescription: stringValue(record, 'highlightDescription', fallbackPoliciesPageConfig.highlightDescription),
    highlightIconKey: safePoliciesIconKey(record.highlightIconKey, fallbackPoliciesPageConfig.highlightIconKey),
    highlightIconImageId: nullableStringValue(record, 'highlightIconImageId'),
    highlightImageId: nullableStringValue(record, 'highlightImageId'),
    secondaryHighlightTitle: stringValue(record, 'secondaryHighlightTitle', fallbackPoliciesPageConfig.secondaryHighlightTitle),
    secondaryHighlightDescription: stringValue(record, 'secondaryHighlightDescription', fallbackPoliciesPageConfig.secondaryHighlightDescription),
    secondaryHighlightIconKey: safePoliciesIconKey(record.secondaryHighlightIconKey, fallbackPoliciesPageConfig.secondaryHighlightIconKey),
    secondaryHighlightIconImageId: nullableStringValue(record, 'secondaryHighlightIconImageId'),
    generalSectionTitle: stringValue(record, 'generalSectionTitle', fallbackPoliciesPageConfig.generalSectionTitle),
    academicSectionTitle: stringValue(record, 'academicSectionTitle', fallbackPoliciesPageConfig.academicSectionTitle),
    conductSectionTitle: stringValue(record, 'conductSectionTitle', fallbackPoliciesPageConfig.conductSectionTitle),
    privacySectionTitle: stringValue(record, 'privacySectionTitle', fallbackPoliciesPageConfig.privacySectionTitle),
    generalPolicyIds: uniqueStrings(record.generalPolicyIds),
    academicPolicyIds: uniqueStrings(record.academicPolicyIds),
    conductPolicyIds: uniqueStrings(record.conductPolicyIds),
    privacyPolicyIds: uniqueStrings(record.privacyPolicyIds),
    policyCategories: parsePolicyCategories(record.policyCategories),
    documentPolicyIds: uniqueStrings(record.documentPolicyIds),
    documentsTitle: stringValue(record, 'documentsTitle', fallbackPoliciesPageConfig.documentsTitle),
    documentsDescription: stringValue(record, 'documentsDescription', fallbackPoliciesPageConfig.documentsDescription),
    faqTitle: stringValue(record, 'faqTitle', fallbackPoliciesPageConfig.faqTitle),
    faqs: parsePolicyFaqs(record.faqs),
    ctaTitle: stringValue(record, 'ctaTitle', fallbackPoliciesPageConfig.ctaTitle),
    ctaDescription: stringValue(record, 'ctaDescription', fallbackPoliciesPageConfig.ctaDescription),
    emailLabel: stringValue(record, 'emailLabel', fallbackPoliciesPageConfig.emailLabel),
    contactEmail: stringValue(record, 'contactEmail', fallbackPoliciesPageConfig.contactEmail),
    phoneLabel: stringValue(record, 'phoneLabel', fallbackPoliciesPageConfig.phoneLabel),
    contactPhone: stringValue(record, 'contactPhone', fallbackPoliciesPageConfig.contactPhone),
  };
}

export function parseAwardCertificationPageConfig(value: unknown): AwardCertificationPageConfig {
  if (!value || typeof value !== 'object') {
    return fallbackAwardCertificationPageConfig;
  }

  const record = value as Record<string, unknown>;

  return {
    heroEyebrow: stringValue(record, 'heroEyebrow', fallbackAwardCertificationPageConfig.heroEyebrow),
    heroTitle: stringValue(record, 'heroTitle', fallbackAwardCertificationPageConfig.heroTitle),
    heroDescription: stringValue(record, 'heroDescription', fallbackAwardCertificationPageConfig.heroDescription),
    introTitle: stringValue(record, 'introTitle', fallbackAwardCertificationPageConfig.introTitle),
    introDescription: stringValue(record, 'introDescription', fallbackAwardCertificationPageConfig.introDescription),
    campusMetricValue: stringValue(record, 'campusMetricValue', fallbackAwardCertificationPageConfig.campusMetricValue),
    campusMetricLabel: stringValue(record, 'campusMetricLabel', fallbackAwardCertificationPageConfig.campusMetricLabel),
    excellenceMetricValue: stringValue(record, 'excellenceMetricValue', fallbackAwardCertificationPageConfig.excellenceMetricValue),
    excellenceMetricLabel: stringValue(record, 'excellenceMetricLabel', fallbackAwardCertificationPageConfig.excellenceMetricLabel),
    introImageId: nullableStringValue(record, 'introImageId'),
    introBadgeTitle: stringValue(record, 'introBadgeTitle', fallbackAwardCertificationPageConfig.introBadgeTitle),
    introBadgeDescription: stringValue(record, 'introBadgeDescription', fallbackAwardCertificationPageConfig.introBadgeDescription),
    featuredTitle: stringValue(record, 'featuredTitle', fallbackAwardCertificationPageConfig.featuredTitle),
    featuredDescription: stringValue(record, 'featuredDescription', fallbackAwardCertificationPageConfig.featuredDescription),
    featuredAwardIds: uniqueStrings(record.featuredAwardIds),
    pillarsTitle: stringValue(record, 'pillarsTitle', fallbackAwardCertificationPageConfig.pillarsTitle),
    pillarsDescription: stringValue(record, 'pillarsDescription', fallbackAwardCertificationPageConfig.pillarsDescription),
    pillars: parsePillars(record.pillars),
    certificationsTitle: stringValue(record, 'certificationsTitle', fallbackAwardCertificationPageConfig.certificationsTitle),
    certifications: parseCertifications(record.certifications),
    milestonesTitle: stringValue(record, 'milestonesTitle', fallbackAwardCertificationPageConfig.milestonesTitle),
    milestones: parseMilestones(record.milestones),
    galleryTitle: stringValue(record, 'galleryTitle', fallbackAwardCertificationPageConfig.galleryTitle),
    galleryImageIds: parseGalleryImageIds(record.galleryImageIds),
    ctaTitle: stringValue(record, 'ctaTitle', fallbackAwardCertificationPageConfig.ctaTitle),
    ctaDescription: stringValue(record, 'ctaDescription', fallbackAwardCertificationPageConfig.ctaDescription),
    primaryCtaLabel: stringValue(record, 'primaryCtaLabel', fallbackAwardCertificationPageConfig.primaryCtaLabel),
    primaryCtaUrl: stringValue(record, 'primaryCtaUrl', fallbackAwardCertificationPageConfig.primaryCtaUrl),
    secondaryCtaLabel: stringValue(record, 'secondaryCtaLabel', fallbackAwardCertificationPageConfig.secondaryCtaLabel),
    secondaryCtaUrl: stringValue(record, 'secondaryCtaUrl', fallbackAwardCertificationPageConfig.secondaryCtaUrl),
  };
}

export async function getAwardCertificationPageConfig() {
  const setting = await prisma.siteSetting.findUnique({
    where: { key: awardCertificationPageSettingKey },
    select: { valueJson: true },
  });

  return {
    config: parseAwardCertificationPageConfig(setting?.valueJson),
    hasSavedConfig: Boolean(setting),
  };
}

export async function getPoliciesPageConfig(): Promise<PoliciesPageData> {
  const setting = await prisma.siteSetting.findUnique({
    where: { key: policiesPageSettingKey },
    select: { valueJson: true },
  });

  return {
    config: parsePoliciesPageConfig(setting?.valueJson),
    hasSavedConfig: Boolean(setting),
  };
}

export function parseGovernmentStaffDisplayConfig(value: unknown): GovernmentStaffDisplayConfig {
  if (!value || typeof value !== 'object') {
    return emptyGovernmentStaffDisplayConfig;
  }

  const record = value as Record<string, unknown>;

  return {
    heroTitle: stringValue(record, 'heroTitle', emptyGovernmentStaffDisplayConfig.heroTitle),
    heroDescription: stringValue(record, 'heroDescription', emptyGovernmentStaffDisplayConfig.heroDescription),
    heroImageId: nullableStringValue(record, 'heroImageId'),
    featuredStaffIds: uniqueStrings(record.featuredStaffIds).slice(0, 1),
    leadershipStaffIds: uniqueStrings(record.leadershipStaffIds),
    teachingStaffIds: uniqueStrings(record.teachingStaffIds),
  };
}

export async function getGovernmentStaffDisplayConfig() {
  const setting = await prisma.siteSetting.findUnique({
    where: { key: governmentStaffDisplaySettingKey },
    select: { valueJson: true },
  });

  return {
    config: parseGovernmentStaffDisplayConfig(setting?.valueJson),
    hasSavedConfig: Boolean(setting),
  };
}

function matchesAny(value: string | null | undefined, terms: string[]) {
  const normalized = value?.toLowerCase() ?? '';

  return terms.some((term) => normalized.includes(term));
}

function selectConfiguredProfiles(
  profiles: PublicStaffProfile[],
  ids: string[],
) {
  return ids
    .map((id) => profiles.find((profile) => profile.id === id))
    .filter((profile): profile is PublicStaffProfile => Boolean(profile));
}

function selectFallbackProfiles(
  profiles: PublicStaffProfile[],
  config: GovernmentStaffDisplayConfig,
  heroImage: PublicPageImage,
): GovernmentStaffPageData {
  const usedIds = new Set<string>();
  const takeUnused = (predicate: (profile: PublicStaffProfile) => boolean, limit?: number) => {
    const selected: PublicStaffProfile[] = [];

    for (const profile of profiles) {
      if (usedIds.has(profile.id) || !predicate(profile)) {
        continue;
      }

      selected.push(profile);
      usedIds.add(profile.id);

      if (limit && selected.length >= limit) {
        break;
      }
    }

    return selected;
  };

  let featuredStaff = takeUnused(
    (profile) => matchesAny(profile.staffGroup, ['principal', 'featured', 'government', 'governance']),
    1,
  );

  if (featuredStaff.length === 0 && profiles[0]) {
    featuredStaff = [profiles[0]];
    usedIds.add(profiles[0].id);
  }

  const departmentLeadership = takeUnused((profile) =>
    matchesAny(profile.staffGroup, ['leadership', 'leader', 'department', 'management', 'admin']) ||
    matchesAny(profile.title, ['head', 'dean', 'director', 'manager', 'principal']),
  );
  const teachingStaff = takeUnused((profile) =>
    matchesAny(profile.staffGroup, ['teacher', 'teaching', 'faculty', 'educator']) ||
    matchesAny(profile.title, ['teacher', 'instructor', 'educator']),
  );
  const supportStaff = takeUnused((profile) =>
    matchesAny(profile.staffGroup, ['support', 'administrative', 'office']) ||
    matchesAny(profile.title, ['registrar', 'admissions', 'counselor', 'finance', 'human resources', 'hr']),
  );

  return { config, heroImage, featuredStaff, departmentLeadership, teachingStaff, supportStaff };
}

export async function getPublishedStaffProfiles() {
  const profiles = await prisma.staffProfile.findMany({
    where: {
      status: ContentStatus.PUBLISHED,
      publishedAt: { not: null },
    },
    include: publicStaffInclude,
    orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
  });

  return profiles.map(toPublicStaff);
}

export async function getPublishedGovernmentStaffPageData(): Promise<GovernmentStaffPageData> {
  const [profiles, display] = await Promise.all([
    getPublishedStaffProfiles(),
    getGovernmentStaffDisplayConfig(),
  ]);
  const imagesById = await getApprovedImagesByIds(display.config.heroImageId ? [display.config.heroImageId] : []);
  const heroImage =
    (display.config.heroImageId ? imagesById.get(display.config.heroImageId) : null) ?? {
      url: fallbackGovernmentStaffHeroImage,
      alt: 'Professional school setting',
    };

  if (!display.hasSavedConfig) {
    return selectFallbackProfiles(profiles, display.config, heroImage);
  }

  const featuredStaff = selectConfiguredProfiles(profiles, display.config.featuredStaffIds.slice(0, 1));
  const departmentLeadership = selectConfiguredProfiles(profiles, display.config.leadershipStaffIds);
  const teachingStaff = selectConfiguredProfiles(profiles, display.config.teachingStaffIds);
  const selectedDisplayIds = new Set([
    ...featuredStaff.map((profile) => profile.id),
    ...departmentLeadership.map((profile) => profile.id),
    ...teachingStaff.map((profile) => profile.id),
  ]);
  const supportStaff = profiles.filter((profile) => {
    if (selectedDisplayIds.has(profile.id)) {
      return false;
    }

    return (
      matchesAny(profile.staffGroup, ['support', 'administrative', 'office']) ||
      matchesAny(profile.title, ['registrar', 'admissions', 'counselor', 'finance', 'human resources', 'hr'])
    );
  });

  return { config: display.config, heroImage, featuredStaff, departmentLeadership, teachingStaff, supportStaff };
}

export async function getPublishedAwards() {
  const awards = await prisma.award.findMany({
    where: {
      status: ContentStatus.PUBLISHED,
      publishedAt: { not: null },
    },
    include: publicAwardInclude,
    orderBy: [{ sortOrder: 'asc' }, { awardDate: 'desc' }, { title: 'asc' }],
  });

  return awards.map(toPublicAward);
}

async function getApprovedImagesByIds(ids: string[]) {
  if (ids.length === 0) {
    return new Map<string, PublicPageImage>();
  }

  const media = await prisma.media.findMany({
    where: {
      id: {
        in: ids,
      },
      status: MediaStatus.APPROVED,
    },
    select: {
      id: true,
      url: true,
      altText: true,
      displayName: true,
      fileName: true,
    },
  });

  return new Map(
    media.map((item) => [
      item.id,
      {
        url: item.url,
        alt: item.altText ?? item.displayName ?? item.fileName,
      },
    ]),
  );
}

async function getApprovedDocumentsByIds(ids: string[]) {
  if (ids.length === 0) {
    return new Map<string, PublicPageDocument>();
  }

  const media = await prisma.media.findMany({
    where: {
      id: {
        in: ids,
      },
      status: MediaStatus.APPROVED,
    },
    select: {
      id: true,
      url: true,
      displayName: true,
      fileName: true,
    },
  });

  return new Map(
    media.map((item) => [
      item.id,
      {
        label: item.displayName ?? item.fileName,
        url: item.url,
      },
    ]),
  );
}

export async function getPublishedPoliciesPageData(): Promise<PoliciesPageData> {
  const { config, hasSavedConfig } = await getPoliciesPageConfig();
  const policyCategories = config.policyCategories?.length ? config.policyCategories : fallbackPoliciesPageConfig.policyCategories;
  const imageIds = [
    ...config.introBadges.map((badge) => badge.iconImageId),
    config.highlightIconImageId,
    config.highlightImageId,
    config.secondaryHighlightIconImageId,
  ].filter((id): id is string => Boolean(id));
  const documentIds = policyCategories
    .flatMap((category) => category.subcategories.map((subcategory) => subcategory.documentMediaId))
    .filter((id): id is string => Boolean(id));
  const [imagesById, documentsById] = await Promise.all([
    getApprovedImagesByIds(imageIds),
    getApprovedDocumentsByIds(documentIds),
  ]);

  return {
    hasSavedConfig,
    config: {
      ...config,
      introBadges: config.introBadges.map((badge) => ({
        ...badge,
        iconImage: badge.iconImageId ? imagesById.get(badge.iconImageId) ?? null : null,
      })),
      highlightIconImage: config.highlightIconImageId ? imagesById.get(config.highlightIconImageId) ?? null : null,
      highlightImage: config.highlightImageId ? imagesById.get(config.highlightImageId) ?? null : null,
      secondaryHighlightIconImage: config.secondaryHighlightIconImageId ? imagesById.get(config.secondaryHighlightIconImageId) ?? null : null,
      policyCategories: policyCategories.map((category) => ({
        ...category,
        subcategories: category.subcategories.map((subcategory) => ({
          ...subcategory,
          document: subcategory.documentMediaId ? documentsById.get(subcategory.documentMediaId) ?? null : null,
        })),
      })),
    },
  };
}

function orderAwardsByIds(awards: PublicAward[], ids: string[]) {
  const awardsById = new Map(awards.map((award) => [award.id, award]));

  return ids
    .map((id) => awardsById.get(id))
    .filter((award): award is PublicAward => Boolean(award));
}

export async function getPublishedAwardCertificationPageData(): Promise<AwardCertificationPageData> {
  const [{ config, hasSavedConfig }, awards] = await Promise.all([
    getAwardCertificationPageConfig(),
    getPublishedAwards(),
  ]);
  const imageIds = [
    config.introImageId,
    ...config.pillars.map((pillar) => pillar.iconImageId),
    ...config.certifications.map((certification) => certification.iconImageId),
    ...config.galleryImageIds,
  ].filter((id): id is string => Boolean(id));
  const imagesById = await getApprovedImagesByIds(imageIds);
  const configuredFeaturedAwards = orderAwardsByIds(awards, config.featuredAwardIds);
  const featuredAwards = hasSavedConfig ? configuredFeaturedAwards : awards.slice(0, 2);
  const introImage =
    (config.introImageId ? imagesById.get(config.introImageId) : null) ?? {
      url: fallbackAwardIntroImage,
      alt: 'Bandos Panha campus building',
    };
  const galleryImages = config.galleryImageIds.map((id, index) => {
    if (id) {
      const image = imagesById.get(id);

      if (image) {
        return image;
      }
    }

    return fallbackAwardGalleryImages[index] ?? fallbackAwardGalleryImages[0];
  });
  const configWithImages: AwardCertificationPageConfig = {
    ...config,
    pillars: config.pillars.map((pillar) => ({
      ...pillar,
      iconImage: pillar.iconImageId ? imagesById.get(pillar.iconImageId) ?? null : null,
    })),
    certifications: config.certifications.map((certification) => ({
      ...certification,
      iconImage: certification.iconImageId ? imagesById.get(certification.iconImageId) ?? null : null,
    })),
  };

  return {
    config: configWithImages,
    featuredAwards,
    introImage,
    galleryImages,
  };
}

export async function getPublishedPolicies() {
  const policies = await prisma.policy.findMany({
    where: {
      status: ContentStatus.PUBLISHED,
      publishedAt: { not: null },
    },
    include: publicPolicyInclude,
    orderBy: [{ sortOrder: 'asc' }, { effectiveDate: 'desc' }, { title: 'asc' }],
  });

  return policies.map(toPublicPolicy);
}
