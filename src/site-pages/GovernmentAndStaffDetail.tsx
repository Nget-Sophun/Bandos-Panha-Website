import {
  CheckCircle2,
  Mail,
  Phone,
} from 'lucide-react';

import type { GovernmentStaffPageData, PublicStaffProfile } from '@/lib/about-content';

type GovernmentAndStaffDetailProps = {
  staffDisplay: GovernmentStaffPageData;
};

function profileLabel(profile: PublicStaffProfile) {
  return profile.department ?? profile.programName ?? profile.campusName ?? profile.staffGroup.replace(/_/g, ' ');
}

function principalOfficeLabel(profile: PublicStaffProfile) {
  if (profile.office) {
    return profile.office;
  }

  return profile.title.toLowerCase().includes('principal') ? 'Office of the Principal' : profileLabel(profile);
}

function EmptyStaffSection({ title }: { title: string }) {
  return (
    <div className="rounded-lg border border-dashed border-outline-variant/70 bg-white/60 p-8 text-center text-sm text-on-surface-variant">
      {title} will appear after profiles are selected and published.
    </div>
  );
}

function FeaturedProfile({ profile }: { profile: PublicStaffProfile }) {
  return (
    <article className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
      <div className="relative">
        <div className="absolute -left-4 -top-4 h-24 w-28 rounded-md bg-secondary-container/45" />
        {profile.image ? (
          <img
            alt={profile.imageAlt}
            className="relative z-10 aspect-[4/5] w-full rounded-lg bg-white object-cover shadow-lg"
            referrerPolicy="no-referrer"
            src={profile.image}
          />
        ) : null}
      </div>
      <div>
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-secondary">Principal</p>
        <h2 className="font-headline text-4xl font-bold text-primary md:text-5xl">{profile.name}</h2>
        {profile.quote ? (
          <p className="mt-6 max-w-3xl text-xl italic leading-relaxed text-on-surface/80">"{profile.quote}"</p>
        ) : null}
        {profile.bio ? (
          <p className="mt-6 max-w-3xl leading-8 text-on-surface-variant">{profile.bio}</p>
        ) : null}
        <div className="mt-7 flex items-center gap-4 text-sm font-bold text-primary">
          <span className="h-px w-12 bg-outline-variant" />
          {principalOfficeLabel(profile)}
        </div>
        {profile.showContact ? (
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-on-surface-variant">
            {profile.email ? <span className="inline-flex items-center gap-2"><Mail className="h-4 w-4 text-secondary" />{profile.email}</span> : null}
            {profile.phone ? <span className="inline-flex items-center gap-2"><Phone className="h-4 w-4 text-secondary" />{profile.phone}</span> : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}

function LeadershipCard({ profile }: { profile: PublicStaffProfile }) {
  return (
    <article className="overflow-hidden rounded-md bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
      {profile.image ? (
        <img
          alt={profile.imageAlt}
          className="aspect-[4/4.2] w-full bg-surface-container-low object-cover"
          referrerPolicy="no-referrer"
          src={profile.image}
        />
      ) : null}
      <div className="p-5">
        <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.12em] text-secondary">{profileLabel(profile)}</p>
        <h3 className="font-headline text-xl font-bold text-primary">{profile.name}</h3>
        <p className="mt-1 text-sm text-on-surface-variant">{profile.title}</p>
      </div>
    </article>
  );
}

function TeacherCard({ profile }: { profile: PublicStaffProfile }) {
  return (
    <article className="text-center">
      {profile.image ? (
        <img
          alt={profile.imageAlt}
          className="mx-auto aspect-square w-full max-w-36 rounded-md bg-surface-container-low object-cover grayscale transition duration-300 hover:grayscale-0"
          referrerPolicy="no-referrer"
          src={profile.image}
        />
      ) : null}
      <h3 className="mt-3 text-sm font-bold text-primary">{profile.name}</h3>
      <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-on-surface-variant">{profileLabel(profile)}</p>
    </article>
  );
}

export function GovernmentAndStaffDetail({ staffDisplay }: GovernmentAndStaffDetailProps) {
  const featuredProfile = staffDisplay.featuredStaff[0] ?? null;

  return (
    <main className="w-full overflow-hidden">
      <section className="relative flex min-h-[440px] sm:min-h-[600px] items-center justify-center overflow-hidden px-5 sm:px-8 py-20 sm:py-28 text-center text-white">
        <div className="absolute inset-0 z-0">
          <img
            alt={staffDisplay.heroImage.alt}
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
            src={staffDisplay.heroImage.url}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/55 to-primary/20" />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl">
          <h1 className="mb-6 sm:mb-8 font-headline text-4xl sm:text-5xl font-bold leading-tight md:text-7xl">{staffDisplay.config.heroTitle}</h1>
          <p className="mx-auto max-w-3xl text-base sm:text-xl font-light leading-relaxed text-white/90">
            {staffDisplay.config.heroDescription}
          </p>
        </div>
      </section>

      <section className="bg-surface px-6 py-14 md:py-24">
        <div className="mx-auto max-w-5xl">
          {featuredProfile ? <FeaturedProfile profile={featuredProfile} /> : <EmptyStaffSection title="Principal section" />}
        </div>
      </section>

      <section className="bg-surface-container-low px-6 py-14 md:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 font-headline text-3xl font-bold text-primary">Department Leadership</h2>
          {staffDisplay.departmentLeadership.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {staffDisplay.departmentLeadership.map((profile) => <LeadershipCard key={profile.id} profile={profile} />)}
            </div>
          ) : (
            <EmptyStaffSection title="Department leadership" />
          )}
        </div>
      </section>

      <section className="bg-surface px-6 py-14 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <div>
              <h2 className="font-headline text-3xl font-bold text-primary">Our Teaching Staff</h2>
              <p className="mt-2 text-on-surface-variant">A collective of qualified educators guiding students across our programs.</p>
            </div>
          </div>
          {staffDisplay.teachingStaff.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {staffDisplay.teachingStaff.map((profile) => <TeacherCard key={profile.id} profile={profile} />)}
            </div>
          ) : (
            <EmptyStaffSection title="Teaching staff" />
          )}
        </div>
      </section>

      {staffDisplay.supportStaff.length > 0 ? (
        <section className="bg-surface-container-low px-6 py-20">
          <div className="mx-auto max-w-5xl rounded-lg bg-white p-8 shadow-sm md:p-10">
            <div className="grid gap-8 md:grid-cols-[0.8fr_1.6fr] md:items-center">
              <div>
                <h2 className="font-headline text-3xl font-bold text-primary">Administrative & Support Staff</h2>
                <p className="mt-4 leading-7 text-on-surface-variant">
                  The heartbeat of our campus life, ensuring every student and parent receives the attention they deserve.
                </p>
                <ul className="mt-6 space-y-3 text-sm font-semibold text-primary">
                  {['Admissions & Registrar', 'Student Services', 'Finance & HR'].map((item) => (
                    <li className="flex items-center gap-3" key={item}>
                      <CheckCircle2 className="h-4 w-4 text-secondary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {staffDisplay.supportStaff.map((profile) => (
                  <article className="rounded-md bg-surface p-5" key={profile.id}>
                    <h3 className="font-bold text-on-surface">{profile.name}</h3>
                    <p className="mt-1 text-xs text-on-surface-variant">{profile.title}</p>
                    {profile.showContact && profile.email ? (
                      <a className="mt-3 inline-block text-xs font-bold text-primary hover:underline" href={`mailto:${profile.email}`}>Contact</a>
                    ) : null}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}

    </main>
  );
}
