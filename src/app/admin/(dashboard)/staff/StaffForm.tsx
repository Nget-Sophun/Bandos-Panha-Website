import Link from 'next/link';

import { type Campus, ContentStatus, type Media, type Program, type StaffProfile } from '../../../../../generated/prisma/client';
import { formatDateForInput, statusLabel, textFromJson } from '@/lib/about-content';
import { AdminSubmitButton } from '@/components/admin/AdminSubmitButton';
import { MediaPicker } from '@/components/admin/MediaPicker';

type StaffFormProps = {
  action: string;
  profile?: StaffProfile;
  media: Pick<Media, 'id' | 'displayName' | 'fileName' | 'status'>[];
  campuses: Pick<Campus, 'id' | 'name'>[];
  programs: Pick<Program, 'id' | 'name'>[];
  error?: string;
};

function fieldClassName() {
  return 'w-full rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm text-[#10231b] outline-none transition focus:border-[#00502e] focus:ring-2 focus:ring-[#00502e]/20';
}

function labelClassName() {
  return 'block text-sm font-semibold text-[#0f3d2e]';
}

export function StaffForm({ action, profile, media, campuses, programs, error }: StaffFormProps) {
  const isPublished = profile?.status === ContentStatus.PUBLISHED;

  return (
    <form action={action} className="space-y-6" method="POST">
      {error ? <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div> : null}
      <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-[#0f3d2e]">Profile</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="name">Name</label>
            <input className={fieldClassName()} defaultValue={profile?.name ?? ''} id="name" name="name" required />
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="slug">Slug</label>
            <input className={fieldClassName()} defaultValue={profile?.slug ?? ''} id="slug" name="slug" placeholder="auto-generated from name" />
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="title">Title</label>
            <input className={fieldClassName()} defaultValue={profile?.title ?? ''} id="title" name="title" required />
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="department">Department</label>
            <input className={fieldClassName()} defaultValue={profile?.department ?? ''} id="department" name="department" />
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="staffGroup">Staff Group</label>
            <input className={fieldClassName()} defaultValue={profile?.staffGroup ?? 'staff'} id="staffGroup" name="staffGroup" placeholder="principal, leadership, teacher, staff" />
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="sortOrder">Sort Order</label>
            <input className={fieldClassName()} defaultValue={profile?.sortOrder ?? 0} id="sortOrder" name="sortOrder" type="number" />
          </div>
          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="bio">Bio</label>
            <textarea className={`${fieldClassName()} min-h-32`} defaultValue={textFromJson(profile?.bio)} id="bio" name="bio" />
          </div>
          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="quote">Quote</label>
            <textarea className={`${fieldClassName()} min-h-20`} defaultValue={profile?.quote ?? ''} id="quote" name="quote" />
          </div>
        </div>
      </section>
      <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-[#0f3d2e]">Image And Associations</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <MediaPicker initialMedia={media} label="Profile Photo" name="photoMediaId" value={profile?.photoMediaId ?? ''} />
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="campusId">Campus</label>
            <select className={fieldClassName()} defaultValue={profile?.campusId ?? ''} id="campusId" name="campusId">
              <option value="">No campus</option>
              {campuses.map((campus) => <option key={campus.id} value={campus.id}>{campus.name}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="programId">Program</label>
            <select className={fieldClassName()} defaultValue={profile?.programId ?? ''} id="programId" name="programId">
              <option value="">No program</option>
              {programs.map((program) => <option key={program.id} value={program.id}>{program.name}</option>)}
            </select>
          </div>
          <label className="mt-7 flex items-center gap-3 text-sm font-semibold text-[#0f3d2e]">
            <input className="h-4 w-4 accent-[#00502e]" defaultChecked={profile?.showContact ?? false} name="showContact" type="checkbox" />
            Show contact details publicly
          </label>
        </div>
      </section>
      <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-[#0f3d2e]">Contact</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          <input aria-label="Office" className={fieldClassName()} defaultValue={profile?.office ?? ''} name="office" placeholder="Office" />
          <input aria-label="Email" className={fieldClassName()} defaultValue={profile?.email ?? ''} name="email" placeholder="Email" type="email" />
          <input aria-label="Phone" className={fieldClassName()} defaultValue={profile?.phone ?? ''} name="phone" placeholder="Phone" />
        </div>
      </section>
      <div className="sticky bottom-0 flex flex-col gap-3 border-t border-[#d9e5de] bg-[#f5f8f6]/95 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-[#607268]">Status: <span className="font-semibold text-[#0f3d2e]">{profile ? statusLabel(profile.status) : 'Draft'}</span></div>
        <div className="flex flex-wrap gap-2">
          <Link className="rounded-md border border-[#c8d8ce] bg-white px-4 py-2 text-sm font-semibold text-[#0f3d2e]" href="/admin/staff">Cancel</Link>
          <AdminSubmitButton value="draft">{isPublished ? 'Save Changes' : 'Save Draft'}</AdminSubmitButton>
          <AdminSubmitButton value="publish" variant="primary">Publish</AdminSubmitButton>
        </div>
      </div>
    </form>
  );
}
