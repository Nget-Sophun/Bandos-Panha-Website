import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';

import { campuses } from '../src/site-data/campuses';
import { hashPassword } from '../src/lib/auth/password';
import { permissionKeys, roleKeys, rolePermissionMap } from '../src/lib/auth/permissions';
import {
  ContentStatus,
  MediaStatus,
  PrismaClient,
  SettingValueType,
  UserStatus,
} from '../generated/prisma/client';

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error('DATABASE_URL is required to run the database seed.');
}

const adapter = new PrismaPg(databaseUrl);
const prisma = new PrismaClient({ adapter });

const permissions = Object.values(permissionKeys);

const roles = [
  {
    key: roleKeys.superAdmin,
    name: 'Super Admin',
    description: 'Full access to users, settings, publishing, and all content.',
    permissions: rolePermissionMap[roleKeys.superAdmin],
  },
  {
    key: roleKeys.contentManager,
    name: 'Content Manager',
    description: 'Can manage and publish most website content.',
    permissions: rolePermissionMap[roleKeys.contentManager],
  },
  {
    key: roleKeys.editor,
    name: 'Editor',
    description: 'Can draft, edit, upload media, and submit content for review.',
    permissions: rolePermissionMap[roleKeys.editor],
  },
  {
    key: roleKeys.viewer,
    name: 'Viewer',
    description: 'Can view admin content without making changes.',
    permissions: rolePermissionMap[roleKeys.viewer],
  },
];

const programSeeds = [
  {
    name: 'Khmer General Education',
    slug: 'khmer-general-education',
    label: 'National Curriculum',
    summary:
      'Khmer-language general education pathway aligned to the current public website content and awaiting official standards confirmation.',
    gradeRange: 'Preschool, Primary School, Secondary School',
    sections: [
      {
        sectionType: 'learning_area',
        title: 'Mathematics',
        body: { description: 'Structured numeracy and problem-solving foundations.' },
      },
      {
        sectionType: 'learning_area',
        title: 'Science & Tech',
        body: { description: 'Science, technology, and practical inquiry.' },
      },
      {
        sectionType: 'benefit',
        title: 'Khmer Identity',
        body: { description: 'Academic growth connected to Cambodian language and culture.' },
      },
    ],
  },
  {
    name: 'English General Education',
    slug: 'english-general-education',
    label: 'Academic Excellence',
    summary:
      'English-language general education pathway based on current page content and awaiting official certification review.',
    gradeRange: 'Primary School, Lower Secondary, Upper Secondary',
    sections: [
      {
        sectionType: 'learning_area',
        title: 'Academic Writing',
        body: { description: 'Writing, research, and communication practice.' },
      },
      {
        sectionType: 'learning_area',
        title: 'Digital Literacy',
        body: { description: 'Digital fluency for modern academic work.' },
      },
      {
        sectionType: 'benefit',
        title: 'Global Readiness',
        body: { description: 'Language confidence for future study pathways.' },
      },
    ],
  },
  {
    name: 'Chinese General Education',
    slug: 'chinese-general-education',
    label: 'Academic Excellence',
    summary:
      'Chinese-language general education pathway based on current page content and awaiting official standards confirmation.',
    gradeRange: 'Preschool, Primary, Secondary',
    sections: [
      {
        sectionType: 'learning_area',
        title: 'Mandarin Literature',
        body: { description: 'Language, reading, and literature foundations.' },
      },
      {
        sectionType: 'learning_area',
        title: 'Business Communication',
        body: { description: 'Practical communication skills for future opportunities.' },
      },
      {
        sectionType: 'benefit',
        title: 'Multilingual Advantage',
        body: { description: 'A pathway for trilingual learning goals.' },
      },
    ],
  },
];

async function seedRolesAndPermissions() {
  const permissionRecords = new Map<string, { id: string }>();

  for (const key of permissions) {
    const permission = await prisma.permission.upsert({
      where: { key },
      update: {},
      create: {
        key,
        description: `Allows ${key.replace('.', ' ')}`,
      },
      select: { id: true },
    });

    permissionRecords.set(key, permission);
  }

  for (const roleSeed of roles) {
    const role = await prisma.role.upsert({
      where: { key: roleSeed.key },
      update: {
        name: roleSeed.name,
        description: roleSeed.description,
        isSystem: true,
      },
      create: {
        key: roleSeed.key,
        name: roleSeed.name,
        description: roleSeed.description,
        isSystem: true,
      },
      select: { id: true },
    });

    for (const permissionKey of roleSeed.permissions) {
      const permission = permissionRecords.get(permissionKey);

      if (!permission) {
        continue;
      }

      await prisma.rolePermission.upsert({
        where: {
          roleId_permissionId: {
            roleId: role.id,
            permissionId: permission.id,
          },
        },
        update: {},
        create: {
          roleId: role.id,
          permissionId: permission.id,
        },
      });
    }
  }
}

async function seedDefaultAdmin() {
  const email = process.env.ADMIN_DEFAULT_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_DEFAULT_PASSWORD;
  const name = process.env.ADMIN_DEFAULT_NAME?.trim() || 'Super Admin';

  if (!email || !password) {
    console.warn('Skipping default admin seed because ADMIN_DEFAULT_EMAIL or ADMIN_DEFAULT_PASSWORD is missing.');
    return;
  }

  const user = await prisma.user.upsert({
    where: { email },
    update: {
      name,
      status: UserStatus.ACTIVE,
    },
    create: {
      email,
      name,
      passwordHash: hashPassword(password),
      status: UserStatus.ACTIVE,
      passwordChangedAt: new Date(),
    },
    select: { id: true },
  });

  const superAdminRole = await prisma.role.findUniqueOrThrow({
    where: { key: roleKeys.superAdmin },
    select: { id: true },
  });

  await prisma.userRole.upsert({
    where: {
      userId_roleId: {
        userId: user.id,
        roleId: superAdminRole.id,
      },
    },
    update: {},
    create: {
      userId: user.id,
      roleId: superAdminRole.id,
    },
  });
}

async function seedSiteSettings() {
  const settings = [
    {
      key: 'school.display_name',
      label: 'School Display Name',
      group: 'identity',
      valueType: SettingValueType.STRING,
      valueString: 'Bandos Panha',
    },
    {
      key: 'school.official_name_review',
      label: 'Official School Name For Review',
      group: 'identity',
      valueType: SettingValueType.JSON,
      valueJson: {
        variants: [
          'Bandos Panha',
          'Bandos Panha International School',
          'Bandos Panha International Academy',
          'Bandos Panha Educational Institution',
        ],
        note: 'Content inventory says stakeholders must confirm the official public and legal names.',
      },
    },
    {
      key: 'contact.main_phone',
      label: 'Main Phone',
      group: 'contact',
      valueType: SettingValueType.STRING,
      valueString: '+855 23 888 999',
    },
    {
      key: 'contact.main_email',
      label: 'Main Email',
      group: 'contact',
      valueType: SettingValueType.STRING,
      valueString: 'info@bandospanha.edu.kh',
    },
    {
      key: 'seo.default_title',
      label: 'Meta Title',
      group: 'seo',
      valueType: SettingValueType.STRING,
      valueString: 'Bandos Panha School',
    },
    {
      key: 'seo.default_description',
      label: 'Meta Description',
      group: 'seo',
      valueType: SettingValueType.STRING,
      valueString: 'Bandos Panha School public website content pending stakeholder approval.',
    },
    {
      key: 'seo.cover_image',
      label: 'Cover Image',
      group: 'seo',
      valueType: SettingValueType.MEDIA,
      mediaId: null,
    },
  ];

  for (const setting of settings) {
    await prisma.siteSetting.upsert({
      where: { key: setting.key },
      update: setting,
      create: setting,
    });
  }
}

async function seedNavigation() {
  const navigationItems = [
    { group: 'main', label: 'Home', url: '/', sortOrder: 1 },
    { group: 'main', label: 'About', url: '/about/bandos-panha', sortOrder: 2 },
    { group: 'main', label: 'Programs', url: '/programs', sortOrder: 3 },
    { group: 'main', label: 'Admission', url: '/admission', sortOrder: 4 },
    { group: 'main', label: 'Tuition Fee', url: '/tuition-fee', sortOrder: 5 },
    { group: 'main', label: 'News & Events', url: '/news-and-events', sortOrder: 6 },
    { group: 'main', label: 'Campuses', url: '/campuses', sortOrder: 7 },
    { group: 'main', label: 'School Calendar', url: '/school-calendar', sortOrder: 8 },
    { group: 'main', label: 'Contact', url: '/contact', sortOrder: 9 },
    { group: 'footer', label: 'Policies & Terms', url: '/about/policies-and-terms', sortOrder: 1 },
    { group: 'footer', label: 'Awards & Certification', url: '/about/award-and-certification', sortOrder: 2 },
  ];

  for (const item of navigationItems) {
    await prisma.navigationItem.upsert({
      where: {
        group_label_url: {
          group: item.group,
          label: item.label,
          url: item.url,
        },
      },
      update: {
        sortOrder: item.sortOrder,
        isEnabled: true,
      },
      create: item,
    });
  }
}

async function seedMedia() {
  await prisma.media.upsert({
    where: {
      storageProvider_storageKey: {
        storageProvider: 'local',
        storageKey: 'public/logo-bandospanha.svg',
      },
    },
    update: {
      fileName: 'logo-bandospanha.svg',
      displayName: 'Bandos Panha Logo',
      mimeType: 'image/svg+xml',
      url: '/logo-bandospanha.svg',
      altText: 'Bandos Panha logo',
      role: 'logo',
      status: MediaStatus.APPROVED,
    },
    create: {
      fileName: 'logo-bandospanha.svg',
      displayName: 'Bandos Panha Logo',
      mimeType: 'image/svg+xml',
      storageProvider: 'local',
      storageKey: 'public/logo-bandospanha.svg',
      url: '/logo-bandospanha.svg',
      altText: 'Bandos Panha logo',
      role: 'logo',
      status: MediaStatus.APPROVED,
    },
  });
}

async function seedCampuses() {
  for (const campus of campuses) {
    const storageKey = `external/campuses/${campus.slug}`;

    const media = await prisma.media.upsert({
      where: {
        storageProvider_storageKey: {
          storageProvider: 'external',
          storageKey,
        },
      },
      update: {
        fileName: `${campus.slug}.jpg`,
        displayName: `${campus.name} image`,
        mimeType: 'image/jpeg',
        url: campus.image,
        sourceUrl: campus.image,
        altText: `${campus.name} campus image`,
        role: 'campus_image',
        status: MediaStatus.DRAFT,
      },
      create: {
        fileName: `${campus.slug}.jpg`,
        displayName: `${campus.name} image`,
        mimeType: 'image/jpeg',
        storageProvider: 'external',
        storageKey,
        url: campus.image,
        sourceUrl: campus.image,
        altText: `${campus.name} campus image`,
        role: 'campus_image',
        status: MediaStatus.DRAFT,
      },
      select: { id: true },
    });

    await prisma.campus.upsert({
      where: { slug: campus.slug },
      update: {
        name: campus.name,
        campusNumber: campus.id,
        label: campus.label,
        summary: campus.focus,
        description: { text: campus.description },
        address: campus.address,
        city: campus.location,
        province: campus.location,
        phone: campus.phone,
        featuredImageId: media.id,
        quickFacts: {
          badge: campus.badge,
          capacity: campus.capacity,
          grades: campus.grades,
          labs: campus.labs,
          resources: campus.resources,
        },
        status: ContentStatus.REVIEW,
        sortOrder: campus.id,
      },
      create: {
        name: campus.name,
        slug: campus.slug,
        campusNumber: campus.id,
        label: campus.label,
        summary: campus.focus,
        description: { text: campus.description },
        address: campus.address,
        city: campus.location,
        province: campus.location,
        phone: campus.phone,
        featuredImageId: media.id,
        quickFacts: {
          badge: campus.badge,
          capacity: campus.capacity,
          grades: campus.grades,
          labs: campus.labs,
          resources: campus.resources,
        },
        status: ContentStatus.REVIEW,
        sortOrder: campus.id,
      },
    });
  }
}

async function seedPrograms() {
  for (const programSeed of programSeeds) {
    const program = await prisma.program.upsert({
      where: { slug: programSeed.slug },
      update: {
        name: programSeed.name,
        label: programSeed.label,
        summary: programSeed.summary,
        gradeRange: programSeed.gradeRange,
        overview: {
          note: 'Seeded from current public website content. Official program facts require stakeholder confirmation.',
        },
        status: ContentStatus.REVIEW,
        sortOrder: programSeeds.indexOf(programSeed) + 1,
      },
      create: {
        name: programSeed.name,
        slug: programSeed.slug,
        label: programSeed.label,
        summary: programSeed.summary,
        gradeRange: programSeed.gradeRange,
        overview: {
          note: 'Seeded from current public website content. Official program facts require stakeholder confirmation.',
        },
        status: ContentStatus.REVIEW,
        sortOrder: programSeeds.indexOf(programSeed) + 1,
      },
      select: { id: true },
    });

    await prisma.programSection.deleteMany({ where: { programId: program.id } });

    await prisma.programSection.createMany({
      data: programSeed.sections.map((section, index) => ({
        programId: program.id,
        sectionType: section.sectionType,
        title: section.title,
        body: section.body,
        sortOrder: index + 1,
      })),
    });
  }
}

async function seedAdmission() {
  const publishedAt = new Date('2026-06-01T00:00:00.000Z');
  const admissionHeroUrl =
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCeWMxZ_O5AaAA0M3fh9cKcwVsqY3ieBdoxj-BusYGVHzO9I8F4WLmLd8zAIBLiElSEdd3TjtbIFziE0V19Jy-1TY_oel7nohHNEXA5pK6FlFk6evSe1hblsKWUwhZfvArjAjlId2tGMIh5FI36PEtBxFt8howj1S8xu7Rx_KWg6506v3FA67uUwbIFYPMOyhWObBNIo5KZnQk2ozxl3rkQ6bY-BT4T8aaa8dIpU1U6Cislp8FajteyFC0iufRyN2Fq_zAX8-POR8Y';
  const heroImage = await prisma.media.upsert({
    where: {
      storageProvider_storageKey: {
        storageProvider: 'external',
        storageKey: 'external/admission/hero',
      },
    },
    update: {
      fileName: 'admission-hero.jpg',
      displayName: 'Admission hero image',
      mimeType: 'image/jpeg',
      url: admissionHeroUrl,
      sourceUrl: admissionHeroUrl,
      altText: 'Students arriving at Bandos Panha school',
      role: 'admission_hero',
      status: MediaStatus.APPROVED,
    },
    create: {
      fileName: 'admission-hero.jpg',
      displayName: 'Admission hero image',
      mimeType: 'image/jpeg',
      storageProvider: 'external',
      storageKey: 'external/admission/hero',
      url: admissionHeroUrl,
      sourceUrl: admissionHeroUrl,
      altText: 'Students arriving at Bandos Panha school',
      role: 'admission_hero',
      status: MediaStatus.APPROVED,
    },
    select: { id: true },
  });
  const admissionPageData = {
    title: 'Admission',
    intro: {
      text: 'Begin a transformative educational journey designed to empower the next generation of Cambodian leaders and innovators.',
    },
    assessmentInfo: {
      text: 'At Bandos Panha International School, our admission process is more than a procedure; it is the start of a partnership. We look for curious minds and spirited characters who will contribute to our vibrant academic community.',
    },
    eligibility: {
      items: [
        'Preschool and kindergarten applicants are placed by age readiness and family consultation.',
        'Primary school applicants are reviewed by grade level, previous learning records, and placement needs.',
        'Lower secondary applicants may complete a placement assessment before final grade confirmation.',
        'Upper secondary applicants should provide recent academic records for pathway planning.',
      ],
    },
    campusSelectionCopy: {
      text: 'Admissions advisors help families compare Khmer, English, and Chinese program pathways across available campuses before enrollment is confirmed.',
    },
    contactInfo: {
      phone: '+855 23 888 999',
      email: 'admission@bandospanha.edu.kh',
      hours: 'Mon - Sat: 7:30 AM - 5:30 PM',
    },
    ctaText: 'Schedule a School Tour',
    ctaUrl: '/contact',
    featuredImageId: heroImage.id,
    effectiveDate: publishedAt,
    publishedAt,
    status: ContentStatus.PUBLISHED,
  };

  const admission = await prisma.admissionPage.upsert({
    where: { slug: 'admission' },
    update: admissionPageData,
    create: {
      slug: 'admission',
      ...admissionPageData,
    },
    select: { id: true },
  });

  await prisma.admissionStep.deleteMany({ where: { admissionPageId: admission.id } });
  await prisma.admissionRequiredDocument.deleteMany({ where: { admissionPageId: admission.id } });
  await prisma.faq.deleteMany({
    where: {
      entityType: 'admission_page',
      entityId: admission.id,
    },
  });

  await prisma.admissionStep.createMany({
    data: [
      ['Inquiry', 'Submit an online inquiry or visit any campus to share your child\'s grade level, preferred program, and family contact details.', 'clipboard'],
      ['Consultation', 'Meet with admissions and academic advisors to discuss goals, language pathway, campus fit, and placement needs.', 'users'],
      ['Application', 'Complete the enrollment form and submit identification, school records, photos, and health information.', 'document'],
      ['Review', 'The admissions team reviews documents, academic history, and available placement for the selected program.', 'file'],
      ['Assessment', 'Students complete any required placement assessment or family meeting so the school can recommend the best class level.', 'check'],
      ['Enrollment', 'Confirm the offer, complete payment steps, and receive orientation details before the first school day.', 'check'],
    ].map(([title, description, iconKey], index) => ({
      admissionPageId: admission.id,
      stepNumber: index + 1,
      title,
      description,
      iconKey,
      sortOrder: index + 1,
    })),
  });

  await prisma.admissionRequiredDocument.createMany({
    data: [
      ['Student Passport/ID Photos', '4 recent color photos in the requested school format.'],
      ['Birth Certificate or Passport', 'Original document and photocopy for identity verification.'],
      ['Previous School Records', 'Recent transcripts or report cards for grade placement review.'],
      ['Parent or Guardian Identification', 'Valid ID or passport copy for the enrolling parent or guardian.'],
      ['Medical Records', 'Immunization and health information for student safety planning.'],
    ].map(([title, description], index) => ({
      admissionPageId: admission.id,
      title,
      description,
      isRequired: true,
      sortOrder: index + 1,
    })),
  });

  await prisma.faq.createMany({
    data: [
      {
        question: 'What are the school hours?',
        answer: 'Primary and secondary school hours are generally 7:30 AM to 4:30 PM. Kindergarten schedules may vary by program and campus.',
      },
      {
        question: 'Is school transportation available?',
        answer: 'Yes. Transportation options are available for families across Phnom Penh and can be discussed during admission consultation.',
      },
      {
        question: 'Can students transfer during the school year?',
        answer: 'Transfer applications are reviewed by grade level, academic record, available seats, and placement assessment results.',
      },
      {
        question: 'Are scholarships available?',
        answer: 'Scholarship availability is reviewed by the school each academic year. Admissions can share the current criteria and deadlines.',
      },
    ].map((faq, index) => ({
      entityType: 'admission_page',
      entityId: admission.id,
      question: faq.question,
      answer: faq.answer,
      status: ContentStatus.PUBLISHED,
      publishedAt,
      sortOrder: index + 1,
    })),
  });
}

async function seedTuition() {
  const tuition = await prisma.tuitionVersion.upsert({
    where: {
      academicYear_effectiveDate: {
        academicYear: '2024-2025',
        effectiveDate: new Date('2024-08-01T00:00:00.000Z'),
      },
    },
    update: {
      title: 'Tuition & Fees',
      intro: {
        text: 'Transparent and structured fee guidance for our multi-campus school network, ensuring clarity for your child\'s academic journey.',
      },
      paymentTerms: {
        items: [
          'Annual | Paid in full before August 15th | 5% Discount | Recommended for maximum savings',
          'Semi-Annual | Two equal installments | Aug 15th + Jan 15th | 2% processing fee applies',
          'Quarterly | Four equal installments | Aug + Nov + Jan + Apr | 5% processing fee applies',
        ],
      },
      policyNotes: {
        items: [
          'Late Payments | A surcharge may be applied to fees paid after the specified due dates.',
          'Refund Policy | Withdrawal and refund requests are reviewed according to the published academic term policy.',
          'Sibling Discounts | Families with multiple enrolled children may qualify for sibling discount consideration.',
          'Enrollment Deposits | Seats are secured after the enrollment deposit is received and confirmed by finance.',
        ],
      },
      estimatorRules: {
        overview: {
          label: 'Commitment to Excellence',
          title: 'Investing in a Global Future',
          body: 'At Bandos Panha International Academy, we believe that education is the most significant investment a family can make. Our tuition structure is designed to reflect the high caliber of our programs, resources, and student support.\n\nWe are committed to maintaining a transparent pricing model so families can plan their children\'s educational path with confidence and ease.',
        },
        estimator: {
          note: 'Estimated annual tuition excludes uniforms and transport.',
        },
        faqs: [
          {
            question: 'Are there scholarships available for high-achieving students?',
            answer: 'Scholarship availability is reviewed by the school each academic year. Please contact finance for current criteria and deadlines.',
          },
          {
            question: 'Does the tuition include school lunch and transportation?',
            answer: 'School lunch and transportation are optional services and are billed separately from core tuition fees.',
          },
          {
            question: 'Can I pay tuition monthly?',
            answer: 'Standard payment plans are annual, semi-annual, and quarterly. Monthly payment options may be available through specific finance arrangements.',
          },
        ],
      },
      status: ContentStatus.REVIEW,
    },
    create: {
      academicYear: '2024-2025',
      title: 'Tuition & Fees',
      intro: {
        text: 'Transparent and structured fee guidance for our multi-campus school network, ensuring clarity for your child\'s academic journey.',
      },
      paymentTerms: {
        items: [
          'Annual | Paid in full before August 15th | 5% Discount | Recommended for maximum savings',
          'Semi-Annual | Two equal installments | Aug 15th + Jan 15th | 2% processing fee applies',
          'Quarterly | Four equal installments | Aug + Nov + Jan + Apr | 5% processing fee applies',
        ],
      },
      policyNotes: {
        items: [
          'Late Payments | A surcharge may be applied to fees paid after the specified due dates.',
          'Refund Policy | Withdrawal and refund requests are reviewed according to the published academic term policy.',
          'Sibling Discounts | Families with multiple enrolled children may qualify for sibling discount consideration.',
          'Enrollment Deposits | Seats are secured after the enrollment deposit is received and confirmed by finance.',
        ],
      },
      estimatorRules: {
        overview: {
          label: 'Commitment to Excellence',
          title: 'Investing in a Global Future',
          body: 'At Bandos Panha International Academy, we believe that education is the most significant investment a family can make. Our tuition structure is designed to reflect the high caliber of our programs, resources, and student support.\n\nWe are committed to maintaining a transparent pricing model so families can plan their children\'s educational path with confidence and ease.',
        },
        estimator: {
          note: 'Estimated annual tuition excludes uniforms and transport.',
        },
        faqs: [
          {
            question: 'Are there scholarships available for high-achieving students?',
            answer: 'Scholarship availability is reviewed by the school each academic year. Please contact finance for current criteria and deadlines.',
          },
          {
            question: 'Does the tuition include school lunch and transportation?',
            answer: 'School lunch and transportation are optional services and are billed separately from core tuition fees.',
          },
          {
            question: 'Can I pay tuition monthly?',
            answer: 'Standard payment plans are annual, semi-annual, and quarterly. Monthly payment options may be available through specific finance arrangements.',
          },
        ],
      },
      effectiveDate: new Date('2024-08-01T00:00:00.000Z'),
      status: ContentStatus.REVIEW,
    },
    select: { id: true },
  });

  await prisma.tuitionFeeRow.deleteMany({ where: { tuitionVersionId: tuition.id } });
  await prisma.tuitionIncidentalFee.deleteMany({ where: { tuitionVersionId: tuition.id } });

  await prisma.tuitionFeeRow.createMany({
    data: [
      ['Khmer Program: Preschool', '1250', false],
      ['Khmer Program: Primary', '1850', false],
      ['Khmer Program: Secondary', '2450', false],
      ['English Program: Preschool', '2800', true],
      ['English Program: Primary', '4200', true],
      ['English Program: Secondary', '5500', true],
      ['Chinese Program: Preschool', '2200', false],
      ['Chinese Program: Primary', '3400', false],
      ['Chinese Program: Secondary', '4600', false],
    ].map(([levelName, amount, isPopular], index) => ({
      tuitionVersionId: tuition.id,
      levelName: String(levelName),
      amount: String(amount),
      currency: 'USD',
      billingPeriod: 'year',
      isPopular: Boolean(isPopular),
      sortOrder: index + 1,
    })),
  });

  await prisma.tuitionIncidentalFee.createMany({
    data: [
      ['School Uniforms', 'Full academic and PE kit', '150', 'year', true],
      ['Health Insurance', 'Mandatory campus coverage', '85', 'year', true],
      ['Learning Materials', 'Textbooks and digital licenses', '200', 'year', true],
      ['Enrollment Fee', 'One-time non-refundable deposit', '500', 'one-time', true],
    ].map(([title, description, amount, frequency, isRequired], index) => ({
      tuitionVersionId: tuition.id,
      title: String(title),
      description: String(description),
      amount: String(amount),
      currency: 'USD',
      frequency: String(frequency),
      isRequired: Boolean(isRequired),
      sortOrder: index + 1,
    })),
  });
}

async function seedNewsCalendarAndSensitiveContent() {
  await prisma.newsArticle.upsert({
    where: { slug: 'student-achievement-placeholder' },
    update: {
      title: 'Student Achievement Story',
      summary: 'Placeholder article structure seeded from the current news detail page.',
      category: 'achievement',
      body: {
        note: 'Current hard-coded news facts require confirmation before publication.',
      },
      status: ContentStatus.REVIEW,
      isFeatured: true,
    },
    create: {
      title: 'Student Achievement Story',
      slug: 'student-achievement-placeholder',
      summary: 'Placeholder article structure seeded from the current news detail page.',
      category: 'achievement',
      body: {
        note: 'Current hard-coded news facts require confirmation before publication.',
      },
      status: ContentStatus.REVIEW,
      isFeatured: true,
    },
  });

  await prisma.calendarEvent.upsert({
    where: { slug: 'academic-year-2024-2025-placeholder' },
    update: {
      title: 'Academic Year 2024-2025',
      description: 'Calendar placeholder seeded from current public calendar content.',
      startDate: new Date('2024-08-15T00:00:00.000Z'),
      endDate: new Date('2025-07-31T00:00:00.000Z'),
      category: 'academic',
      academicYear: '2024-2025',
      status: ContentStatus.REVIEW,
    },
    create: {
      title: 'Academic Year 2024-2025',
      slug: 'academic-year-2024-2025-placeholder',
      description: 'Calendar placeholder seeded from current public calendar content.',
      startDate: new Date('2024-08-15T00:00:00.000Z'),
      endDate: new Date('2025-07-31T00:00:00.000Z'),
      category: 'academic',
      academicYear: '2024-2025',
      status: ContentStatus.REVIEW,
    },
  });

  await prisma.staffProfile.upsert({
    where: { slug: 'principal-placeholder' },
    update: {
      name: 'Principal Profile',
      title: 'Principal',
      staffGroup: 'principal',
      bio: {
        note: 'Seeded placeholder. Confirm name, biography, and photo rights before publishing.',
      },
      status: ContentStatus.REVIEW,
      sortOrder: 1,
    },
    create: {
      name: 'Principal Profile',
      slug: 'principal-placeholder',
      title: 'Principal',
      staffGroup: 'principal',
      bio: {
        note: 'Seeded placeholder. Confirm name, biography, and photo rights before publishing.',
      },
      status: ContentStatus.REVIEW,
      sortOrder: 1,
    },
  });

  await prisma.award.upsert({
    where: { slug: 'award-certification-placeholder' },
    update: {
      title: 'Award And Certification Placeholder',
      awardType: 'recognition',
      description: {
        note: 'Seeded from awards page structure. Official award names, issuers, and dates require approval.',
      },
      status: ContentStatus.REVIEW,
      sortOrder: 1,
    },
    create: {
      title: 'Award And Certification Placeholder',
      slug: 'award-certification-placeholder',
      awardType: 'recognition',
      description: {
        note: 'Seeded from awards page structure. Official award names, issuers, and dates require approval.',
      },
      status: ContentStatus.REVIEW,
      sortOrder: 1,
    },
  });

  await prisma.policy.upsert({
    where: { slug: 'policies-and-terms-placeholder' },
    update: {
      title: 'Policies And Terms Placeholder',
      policyType: 'general_terms',
      summary: 'Policy structure seeded from the current policies page.',
      body: {
        note: 'Replace with approved legal and school policy text before publication.',
      },
      status: ContentStatus.REVIEW,
      sortOrder: 1,
    },
    create: {
      title: 'Policies And Terms Placeholder',
      slug: 'policies-and-terms-placeholder',
      policyType: 'general_terms',
      summary: 'Policy structure seeded from the current policies page.',
      body: {
        note: 'Replace with approved legal and school policy text before publication.',
      },
      status: ContentStatus.REVIEW,
      sortOrder: 1,
    },
  });
}

async function main() {
  await seedRolesAndPermissions();
  await seedDefaultAdmin();
  await seedSiteSettings();
  await seedNavigation();
  await seedMedia();
  await seedCampuses();
  await seedPrograms();
  await seedAdmission();
  await seedTuition();
  await seedNewsCalendarAndSensitiveContent();
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log('Database seed completed.');
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
