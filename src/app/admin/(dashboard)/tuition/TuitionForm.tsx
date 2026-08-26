import Link from 'next/link';

import {
  ContentStatus,
  type Media,
  type TuitionFeeRow,
  type TuitionIncidentalFee,
  type TuitionVersion,
} from '../../../../../generated/prisma/client';
import { MediaPicker } from '@/components/admin/MediaPicker';
import { contactValue, itemsFromJson, textFromJson, tuitionExperienceFromJson, tuitionStatusLabel } from '@/lib/tuition';
import {
  TuitionItemsEditor,
  type PaymentTermEditorValue,
  type TitleDescriptionEditorValue,
  type TuitionFeeRowEditorValue,
  type TuitionIncidentalFeeEditorValue,
} from './TuitionItemsEditor';
import { TuitionSubmitButton } from './TuitionSubmitButton';

type TuitionWithRelations = TuitionVersion & {
  feeRows: TuitionFeeRow[];
  incidentalFees: TuitionIncidentalFee[];
};

type TuitionFormProps = {
  action: string;
  tuition: TuitionWithRelations;
  media: Pick<Media, 'id' | 'displayName' | 'fileName' | 'status' | 'role'>[];
  error?: string;
};

function fieldClassName() {
  return 'w-full rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm text-[#10231b] outline-none transition focus:border-[#00502e] focus:ring-2 focus:ring-[#00502e]/20';
}

function labelClassName() {
  return 'block text-sm font-semibold text-[#0f3d2e]';
}

function formatDateForInput(date: Date) {
  return date.toISOString().slice(0, 10);
}

function decimalText(value: { toString(): string } | null) {
  return value ? value.toString() : '';
}

function feeAmountText(row: TuitionFeeRow) {
  if (row.amount) {
    return decimalText(row.amount);
  }

  if (row.amountMin && row.amountMax) {
    return `${decimalText(row.amountMin)}-${decimalText(row.amountMax)}`;
  }

  return '';
}

function feeRowsValue(tuition: TuitionWithRelations): TuitionFeeRowEditorValue[] {
  return tuition.feeRows
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((row) => ({
      levelName: row.levelName,
      amountValue: feeAmountText(row),
      currency: row.currency,
      billingPeriod: row.billingPeriod,
      isPopular: row.isPopular,
      notes: row.notes ?? '',
    }));
}

function incidentalFeesValue(tuition: TuitionWithRelations): TuitionIncidentalFeeEditorValue[] {
  return tuition.incidentalFees
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((fee) => ({
      title: fee.title,
      description: fee.description ?? '',
      amountValue: decimalText(fee.amount),
      currency: fee.currency ?? 'USD',
      frequency: fee.frequency ?? '',
      isRequired: fee.isRequired,
      iconKey: fee.iconKey ?? '',
    }));
}

function paymentTermsValue(terms: string[]): PaymentTermEditorValue[] {
  return terms.map((term) => {
    const [title = '', description = '', highlight = '', note = ''] = term.split('|').map((part) => part.trim());

    return { title, description, highlight, note };
  });
}

function titleDescriptionValue(items: string[]): TitleDescriptionEditorValue[] {
  return items.map((item) => {
    const [title = '', description = '', iconKey = ''] = item.split('|').map((part) => part.trim());

    return { title, description, iconKey };
  });
}

export function TuitionForm({ action, tuition, media, error }: TuitionFormProps) {
  const isPublished = tuition.status === ContentStatus.PUBLISHED;
  const experience = tuitionExperienceFromJson(tuition.estimatorRules);

  return (
    <form action={action} className="space-y-6" method="POST">
      {error ? (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}
      <input name="contactPhone" type="hidden" value={contactValue(tuition.contactInfo, 'phone')} />
      <input name="contactEmail" type="hidden" value={contactValue(tuition.contactInfo, 'email')} />
      <input name="contactHours" type="hidden" value={contactValue(tuition.contactInfo, 'hours')} />

      <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-[#0f3d2e]">Tuition Version</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="academicYear">Academic Year</label>
            <input className={fieldClassName()} defaultValue={tuition.academicYear} id="academicYear" name="academicYear" required />
          </div>

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="effectiveDate">Effective Date</label>
            <input className={fieldClassName()} defaultValue={formatDateForInput(tuition.effectiveDate)} id="effectiveDate" name="effectiveDate" required type="date" />
          </div>

          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="title">Title</label>
            <input className={fieldClassName()} defaultValue={tuition.title} id="title" maxLength={180} name="title" required />
          </div>

          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="intro">Intro</label>
            <textarea className={`${fieldClassName()} min-h-28`} defaultValue={textFromJson(tuition.intro)} id="intro" name="intro" required />
          </div>

          <MediaPicker initialMedia={media} label="Featured Image" name="featuredImageId" value={tuition.featuredImageId ?? ''} />

          <MediaPicker initialMedia={media} label="Downloadable Fee Document" mode="document" name="downloadMediaId" value={tuition.downloadMediaId ?? ''} />
        </div>
      </section>

      <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-[#0f3d2e]">Page Experience</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="overviewLabel">Overview Label</label>
            <input className={fieldClassName()} defaultValue={experience.overviewLabel} id="overviewLabel" name="overviewLabel" />
          </div>

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="overviewTitle">Overview Title</label>
            <input className={fieldClassName()} defaultValue={experience.overviewTitle} id="overviewTitle" name="overviewTitle" />
          </div>

          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="overviewBody">Overview Body</label>
            <textarea className={`${fieldClassName()} min-h-32`} defaultValue={experience.overviewBody} id="overviewBody" name="overviewBody" />
          </div>

          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="estimatorNote">Estimator Note</label>
            <input className={fieldClassName()} defaultValue={experience.estimatorNote} id="estimatorNote" name="estimatorNote" />
          </div>

        </div>
      </section>

      <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-[#0f3d2e]">Fees, Terms, And FAQs</h2>
        <div className="mt-5">
          <TuitionItemsEditor
            discountNotes={titleDescriptionValue(itemsFromJson(tuition.discountNotes))}
            faqs={experience.faqs}
            feeRows={feeRowsValue(tuition)}
            incidentalFees={incidentalFeesValue(tuition)}
            media={media}
            paymentTerms={paymentTermsValue(itemsFromJson(tuition.paymentTerms))}
            policyNotes={titleDescriptionValue(itemsFromJson(tuition.policyNotes))}
          />
        </div>
      </section>

      <div className="sticky bottom-0 flex flex-col gap-3 border-t border-[#d9e5de] bg-[#f5f8f6]/95 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-[#607268]">
          Status: <span className="font-semibold text-[#0f3d2e]">{tuitionStatusLabel(tuition.status)}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link className="rounded-md border border-[#c8d8ce] bg-white px-4 py-2 text-sm font-semibold text-[#0f3d2e] transition hover:border-[#00502e] hover:text-[#00502e]" href="/admin">
            Cancel
          </Link>
          <TuitionSubmitButton value="draft">{isPublished ? 'Save Changes' : 'Save Draft'}</TuitionSubmitButton>
          <TuitionSubmitButton value="publish" variant="primary">Publish</TuitionSubmitButton>
        </div>
      </div>
    </form>
  );
}
