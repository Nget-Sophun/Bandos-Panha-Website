'use client';

import { Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';

import { MediaPicker, type MediaPickerItem } from '@/components/admin/MediaPicker';
import type { AdmissionDocumentValue, AdmissionFaqValue, AdmissionStepValue } from '@/lib/admission';

type AdmissionItemsEditorProps = {
  documents: AdmissionDocumentValue[];
  faqs: AdmissionFaqValue[];
  media: MediaPickerItem[];
  steps: AdmissionStepValue[];
};

type Editable<T> = T & { key: string };

function fieldClassName() {
  return 'w-full rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm text-[#10231b] outline-none transition focus:border-[#00502e] focus:ring-2 focus:ring-[#00502e]/20';
}

function labelClassName() {
  return 'block text-sm font-semibold text-[#0f3d2e]';
}

function panelClassName() {
  return 'rounded-md border border-[#d9e5de] bg-[#f8faf9] p-4';
}

function newKey(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function mediaIdFromIconKey(iconKey: string) {
  return iconKey.startsWith('media:') ? iconKey.slice('media:'.length) : '';
}

function fallbackIconKey(iconKey: string) {
  return iconKey.startsWith('media:') ? '' : iconKey;
}

function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      className="inline-flex items-center gap-2 rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm font-semibold text-[#0f3d2e] transition hover:bg-[#f2f6f3]"
      onClick={onClick}
      type="button"
    >
      <Plus className="h-4 w-4" />
      {label}
    </button>
  );
}

function RemoveButton({ onClick, title }: { onClick: () => void; title: string }) {
  return (
    <button
      className="rounded-md border border-[#e5c6c6] bg-white p-2 text-[#9c2b2b] transition hover:bg-red-50"
      onClick={onClick}
      title={title}
      type="button"
    >
      <Trash2 className="h-4 w-4" />
    </button>
  );
}

function StepsEditor({ media, steps }: { media: MediaPickerItem[]; steps: AdmissionStepValue[] }) {
  const [items, setItems] = useState<Editable<AdmissionStepValue>[]>(() =>
    steps.map((step, index) => ({ ...step, key: `step-${index}` })),
  );

  function updateItem(index: number, values: Partial<AdmissionStepValue>) {
    setItems((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...values } : item)));
  }

  return (
    <div className="space-y-3">
      <input name="stepsMode" type="hidden" value="fields" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-[#0f3d2e]">Admission Steps</h3>
          <p className="mt-1 text-xs text-[#607268]">Add each step with its number, icon, title, and description.</p>
        </div>
        <AddButton
          label="Add Step"
          onClick={() => setItems((current) => [...current, { key: newKey('step'), stepNumber: current.length + 1, title: '', description: '', iconKey: '' }])}
        />
      </div>
      {items.length === 0 ? <p className="rounded-md border border-dashed border-[#b8cec2] bg-[#f8faf9] px-4 py-5 text-sm text-[#607268]">No admission steps yet.</p> : null}
      <div className="grid gap-4">
        {items.map((step, index) => (
          <div className={panelClassName()} key={step.key}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h4 className="text-sm font-bold text-[#0f3d2e]">Step {index + 1}</h4>
              <RemoveButton onClick={() => setItems((current) => current.filter((_, itemIndex) => itemIndex !== index))} title="Remove step" />
            </div>
            <div className="grid gap-4 lg:grid-cols-[110px_minmax(260px,320px)_1fr]">
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`stepNumber-${step.key}`}>Number</label>
                <input
                  className={fieldClassName()}
                  id={`stepNumber-${step.key}`}
                  min={1}
                  name="stepNumber"
                  onChange={(event) => updateItem(index, { stepNumber: Number(event.target.value) })}
                  type="number"
                  value={step.stepNumber}
                />
              </div>
              <div className="space-y-3">
                <MediaPicker
                  helperText="Choose an image or icon from the media library for this step."
                  initialMedia={media}
                  label="Icon From Media Library"
                  name="stepIconMediaId"
                  status="any"
                  value={mediaIdFromIconKey(step.iconKey)}
                />
                <div className="space-y-2">
                  <label className={labelClassName()} htmlFor={`stepIconKey-${step.key}`}>Fallback Icon Key</label>
                  <input
                    className={fieldClassName()}
                    id={`stepIconKey-${step.key}`}
                    name="stepIconKey"
                    onChange={(event) => updateItem(index, { iconKey: event.target.value })}
                    placeholder="clipboard"
                    value={fallbackIconKey(step.iconKey)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`stepTitle-${step.key}`}>Title</label>
                <input
                  className={fieldClassName()}
                  id={`stepTitle-${step.key}`}
                  name="stepTitle"
                  onChange={(event) => updateItem(index, { title: event.target.value })}
                  required
                  value={step.title}
                />
              </div>
              <div className="space-y-2 lg:col-span-3">
                <label className={labelClassName()} htmlFor={`stepDescription-${step.key}`}>Description</label>
                <textarea
                  className={`${fieldClassName()} min-h-24`}
                  id={`stepDescription-${step.key}`}
                  name="stepDescription"
                  onChange={(event) => updateItem(index, { description: event.target.value })}
                  required
                  value={step.description}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DocumentsEditor({ documents }: { documents: AdmissionDocumentValue[] }) {
  const [items, setItems] = useState<Editable<AdmissionDocumentValue>[]>(() =>
    documents.map((document, index) => ({ ...document, key: `document-${index}` })),
  );

  function updateItem(index: number, values: Partial<AdmissionDocumentValue>) {
    setItems((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...values } : item)));
  }

  return (
    <div className="space-y-3">
      <input name="documentsMode" type="hidden" value="fields" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-[#0f3d2e]">Required Documents</h3>
          <p className="mt-1 text-xs text-[#607268]">Add document requirements and mark each one required or optional.</p>
        </div>
        <AddButton label="Add Document" onClick={() => setItems((current) => [...current, { key: newKey('document'), title: '', description: '', isRequired: true }])} />
      </div>
      {items.length === 0 ? <p className="rounded-md border border-dashed border-[#b8cec2] bg-[#f8faf9] px-4 py-5 text-sm text-[#607268]">No documents yet.</p> : null}
      <div className="grid gap-4">
        {items.map((document, index) => (
          <div className={panelClassName()} key={document.key}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h4 className="text-sm font-bold text-[#0f3d2e]">Document {index + 1}</h4>
              <RemoveButton onClick={() => setItems((current) => current.filter((_, itemIndex) => itemIndex !== index))} title="Remove document" />
            </div>
            <div className="grid gap-4 lg:grid-cols-[1fr_180px]">
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`documentTitle-${document.key}`}>Title</label>
                <input className={fieldClassName()} id={`documentTitle-${document.key}`} name="documentTitle" onChange={(event) => updateItem(index, { title: event.target.value })} required value={document.title} />
              </div>
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`documentRequirement-${document.key}`}>Requirement</label>
                <select className={fieldClassName()} id={`documentRequirement-${document.key}`} name="documentRequirement" onChange={(event) => updateItem(index, { isRequired: event.target.value === 'required' })} value={document.isRequired ? 'required' : 'optional'}>
                  <option value="required">Required</option>
                  <option value="optional">Optional</option>
                </select>
              </div>
              <div className="space-y-2 lg:col-span-2">
                <label className={labelClassName()} htmlFor={`documentDescription-${document.key}`}>Description</label>
                <textarea className={`${fieldClassName()} min-h-20`} id={`documentDescription-${document.key}`} name="documentDescription" onChange={(event) => updateItem(index, { description: event.target.value })} value={document.description} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FaqEditor({ faqs }: { faqs: AdmissionFaqValue[] }) {
  const [items, setItems] = useState<Editable<AdmissionFaqValue>[]>(() =>
    faqs.map((faq, index) => ({ ...faq, key: `faq-${index}` })),
  );

  function updateItem(index: number, values: Partial<AdmissionFaqValue>) {
    setItems((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...values } : item)));
  }

  return (
    <div className="space-y-3">
      <input name="faqsMode" type="hidden" value="fields" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-[#0f3d2e]">FAQ</h3>
          <p className="mt-1 text-xs text-[#607268]">Add common admission questions and answers.</p>
        </div>
        <AddButton label="Add FAQ" onClick={() => setItems((current) => [...current, { key: newKey('faq'), question: '', answer: '' }])} />
      </div>
      {items.length === 0 ? <p className="rounded-md border border-dashed border-[#b8cec2] bg-[#f8faf9] px-4 py-5 text-sm text-[#607268]">No FAQs yet.</p> : null}
      <div className="grid gap-4">
        {items.map((faq, index) => (
          <div className={panelClassName()} key={faq.key}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h4 className="text-sm font-bold text-[#0f3d2e]">FAQ {index + 1}</h4>
              <RemoveButton onClick={() => setItems((current) => current.filter((_, itemIndex) => itemIndex !== index))} title="Remove FAQ" />
            </div>
            <div className="grid gap-4">
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`faqQuestion-${faq.key}`}>Question</label>
                <input className={fieldClassName()} id={`faqQuestion-${faq.key}`} name="faqQuestion" onChange={(event) => updateItem(index, { question: event.target.value })} required value={faq.question} />
              </div>
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`faqAnswer-${faq.key}`}>Answer</label>
                <textarea className={`${fieldClassName()} min-h-24`} id={`faqAnswer-${faq.key}`} name="faqAnswer" onChange={(event) => updateItem(index, { answer: event.target.value })} required value={faq.answer} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdmissionItemsEditor({ documents, faqs, media, steps }: AdmissionItemsEditorProps) {
  return (
    <div className="space-y-6">
      <StepsEditor media={media} steps={steps} />
      <DocumentsEditor documents={documents} />
      <FaqEditor faqs={faqs} />
    </div>
  );
}
