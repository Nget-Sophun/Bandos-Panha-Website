import Link from 'next/link';

import {
  type AdmissionPage,
  type AdmissionRequiredDocument,
  type AdmissionStep,
  ContentStatus,
  type Faq,
  type Media,
} from '../../../../../generated/prisma/client';
import {
  admissionStatusLabel,
  contactValue,
  itemsFromJson,
  textFromJson,
  type AdmissionDocumentValue,
  type AdmissionFaqValue,
  type AdmissionStepValue,
} from '@/lib/admission';
import { AdmissionItemsEditor } from './AdmissionItemsEditor';
import { AdmissionSubmitButton } from './AdmissionSubmitButton';

type AdmissionWithRelations = AdmissionPage & {
  steps: AdmissionStep[];
  requiredDocuments: AdmissionRequiredDocument[];
};

type AdmissionFormProps = {
  action: string;
  admission: AdmissionWithRelations;
  faqs: Faq[];
  media: Pick<Media, 'id' | 'displayName' | 'fileName' | 'status' | 'role'>[];
  error?: string;
};

function fieldClassName() {
  return 'w-full rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm text-[#10231b] outline-none transition focus:border-[#00502e] focus:ring-2 focus:ring-[#00502e]/20';
}

function labelClassName() {
  return 'block text-sm font-semibold text-[#0f3d2e]';
}

function formatDateForInput(date: Date | null) {
  return date ? date.toISOString().slice(0, 10) : '';
}

function stepsValue(admission: AdmissionWithRelations): AdmissionStepValue[] {
  return admission.steps
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((step) => ({
      stepNumber: step.stepNumber,
      title: step.title,
      description: step.description,
      iconKey: step.iconKey ?? '',
    }));
}

function documentsValue(admission: AdmissionWithRelations): AdmissionDocumentValue[] {
  return admission.requiredDocuments
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((document) => ({
      title: document.title,
      description: document.description ?? '',
      isRequired: document.isRequired,
    }));
}

function faqsValue(faqs: Faq[]): AdmissionFaqValue[] {
  return faqs
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((faq) => ({
      question: faq.question,
      answer: faq.answer,
    }));
}

export function AdmissionForm({ action, admission, faqs, media, error }: AdmissionFormProps) {
  const isPublished = admission.status === ContentStatus.PUBLISHED;

  return (
    <form action={action} className="space-y-6" method="POST">
      {error ? (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}
      <input name="ctaText" type="hidden" value={admission.ctaText ?? ''} />
      <input name="ctaUrl" type="hidden" value={admission.ctaUrl ?? ''} />
      <input name="contactPhone" type="hidden" value={contactValue(admission.contactInfo, 'phone')} />
      <input name="contactEmail" type="hidden" value={contactValue(admission.contactInfo, 'email')} />
      <input name="contactHours" type="hidden" value={contactValue(admission.contactInfo, 'hours')} />
      <input name="featuredImageId" type="hidden" value={admission.featuredImageId ?? ''} />

      <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-[#0f3d2e]">Admission Page Content</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="title">Title</label>
            <input className={fieldClassName()} defaultValue={admission.title} id="title" maxLength={180} name="title" required />
          </div>

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="effectiveDate">Effective Date</label>
            <input className={fieldClassName()} defaultValue={formatDateForInput(admission.effectiveDate)} id="effectiveDate" name="effectiveDate" type="date" />
          </div>

          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="intro">Intro</label>
            <textarea className={`${fieldClassName()} min-h-28`} defaultValue={textFromJson(admission.intro)} id="intro" name="intro" required />
          </div>

          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="assessmentInfo">Assessment Info</label>
            <textarea className={`${fieldClassName()} min-h-24`} defaultValue={textFromJson(admission.assessmentInfo)} id="assessmentInfo" name="assessmentInfo" />
          </div>

          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="eligibility">Eligibility</label>
            <textarea className={`${fieldClassName()} min-h-24`} defaultValue={itemsFromJson(admission.eligibility).join('\n')} id="eligibility" name="eligibility" placeholder="One eligibility note per line" />
          </div>

          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="campusSelectionCopy">Campus Selection Copy</label>
            <textarea className={`${fieldClassName()} min-h-24`} defaultValue={textFromJson(admission.campusSelectionCopy)} id="campusSelectionCopy" name="campusSelectionCopy" />
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-[#0f3d2e]">Steps, Documents, FAQ</h2>
        <div className="mt-5">
          <AdmissionItemsEditor documents={documentsValue(admission)} faqs={faqsValue(faqs)} media={media} steps={stepsValue(admission)} />
        </div>
      </section>

      <div className="sticky bottom-0 flex flex-col gap-3 border-t border-[#d9e5de] bg-[#f5f8f6]/95 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-[#607268]">
          Status: <span className="font-semibold text-[#0f3d2e]">{admissionStatusLabel(admission.status)}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link className="rounded-md border border-[#c8d8ce] bg-white px-4 py-2 text-sm font-semibold text-[#0f3d2e] transition hover:border-[#00502e] hover:text-[#00502e]" href="/admin">
            Cancel
          </Link>
          <AdmissionSubmitButton value="draft">{isPublished ? 'Save Changes' : 'Save Draft'}</AdmissionSubmitButton>
          <AdmissionSubmitButton value="publish" variant="primary">Publish</AdmissionSubmitButton>
        </div>
      </div>
    </form>
  );
}
