'use client';

import { Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';

import { MediaPicker, type MediaPickerItem } from '@/components/admin/MediaPicker';
import type { TuitionFaqValue } from '@/lib/tuition';

export type TuitionFeeRowEditorValue = {
  amountValue: string;
  billingPeriod: string;
  currency: string;
  isPopular: boolean;
  levelName: string;
  notes: string;
};

export type TuitionIncidentalFeeEditorValue = {
  amountValue: string;
  currency: string;
  description: string;
  frequency: string;
  iconKey: string;
  isRequired: boolean;
  title: string;
};

export type PaymentTermEditorValue = {
  description: string;
  highlight: string;
  note: string;
  title: string;
};

export type TitleDescriptionEditorValue = {
  description: string;
  iconKey?: string;
  title: string;
};

type TuitionItemsEditorProps = {
  discountNotes: TitleDescriptionEditorValue[];
  faqs: TuitionFaqValue[];
  feeRows: TuitionFeeRowEditorValue[];
  incidentalFees: TuitionIncidentalFeeEditorValue[];
  media: MediaPickerItem[];
  paymentTerms: PaymentTermEditorValue[];
  policyNotes: TitleDescriptionEditorValue[];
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
    <button className="inline-flex items-center gap-2 rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm font-semibold text-[#0f3d2e] transition hover:bg-[#f2f6f3]" onClick={onClick} type="button">
      <Plus className="h-4 w-4" />
      {label}
    </button>
  );
}

function RemoveButton({ onClick, title }: { onClick: () => void; title: string }) {
  return (
    <button className="rounded-md border border-[#e5c6c6] bg-white p-2 text-[#9c2b2b] transition hover:bg-red-50" onClick={onClick} title={title} type="button">
      <Trash2 className="h-4 w-4" />
    </button>
  );
}

function FeeRowsEditor({ feeRows }: { feeRows: TuitionFeeRowEditorValue[] }) {
  const [items, setItems] = useState<Editable<TuitionFeeRowEditorValue>[]>(() => feeRows.map((item, index) => ({ ...item, key: `fee-row-${index}` })));

  function updateItem(index: number, values: Partial<TuitionFeeRowEditorValue>) {
    setItems((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...values } : item)));
  }

  return (
    <div className="space-y-3">
      <input name="feeRowsMode" type="hidden" value="fields" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-[#0f3d2e]">Tuition Fee Rows</h3>
          <p className="mt-1 text-xs text-[#607268]">Manually add each tuition row with its label, amount, billing period, and notes.</p>
        </div>
        <AddButton label="Add Fee Row" onClick={() => setItems((current) => [...current, { key: newKey('fee-row'), levelName: '', amountValue: '', currency: 'USD', billingPeriod: 'year', isPopular: false, notes: '' }])} />
      </div>
      {items.length === 0 ? <p className="rounded-md border border-dashed border-[#b8cec2] bg-[#f8faf9] px-4 py-5 text-sm text-[#607268]">No fee rows yet.</p> : null}
      <div className="grid gap-4">
        {items.map((row, index) => (
          <div className={panelClassName()} key={row.key}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h4 className="text-sm font-bold text-[#0f3d2e]">Fee Row {index + 1}</h4>
              <RemoveButton onClick={() => setItems((current) => current.filter((_, itemIndex) => itemIndex !== index))} title="Remove fee row" />
            </div>
            <div className="grid gap-4 lg:grid-cols-[1fr_160px_120px_150px_130px]">
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`feeRowLevelName-${row.key}`}>Fee Row Label</label>
                <input className={fieldClassName()} id={`feeRowLevelName-${row.key}`} name="feeRowLevelName" onChange={(event) => updateItem(index, { levelName: event.target.value })} placeholder="Preschool, Grade 1, Khmer Primary" required value={row.levelName} />
              </div>
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`feeRowAmount-${row.key}`}>Amount</label>
                <input className={fieldClassName()} id={`feeRowAmount-${row.key}`} name="feeRowAmount" onChange={(event) => updateItem(index, { amountValue: event.target.value })} placeholder="1250 or 1200-1500" value={row.amountValue} />
              </div>
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`feeRowCurrency-${row.key}`}>Currency</label>
                <input className={fieldClassName()} id={`feeRowCurrency-${row.key}`} name="feeRowCurrency" onChange={(event) => updateItem(index, { currency: event.target.value })} required value={row.currency} />
              </div>
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`feeRowBillingPeriod-${row.key}`}>Billing</label>
                <input className={fieldClassName()} id={`feeRowBillingPeriod-${row.key}`} name="feeRowBillingPeriod" onChange={(event) => updateItem(index, { billingPeriod: event.target.value })} required value={row.billingPeriod} />
              </div>
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`feeRowPopular-${row.key}`}>Highlight</label>
                <select className={fieldClassName()} id={`feeRowPopular-${row.key}`} name="feeRowPopular" onChange={(event) => updateItem(index, { isPopular: event.target.value === 'popular' })} value={row.isPopular ? 'popular' : ''}>
                  <option value="">Standard</option>
                  <option value="popular">Popular</option>
                </select>
              </div>
              <div className="space-y-2 lg:col-span-5">
                <label className={labelClassName()} htmlFor={`feeRowNotes-${row.key}`}>Notes</label>
                <textarea className={`${fieldClassName()} min-h-20`} id={`feeRowNotes-${row.key}`} name="feeRowNotes" onChange={(event) => updateItem(index, { notes: event.target.value })} value={row.notes} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function IncidentalFeesEditor({ incidentalFees, media }: { incidentalFees: TuitionIncidentalFeeEditorValue[]; media: MediaPickerItem[] }) {
  const [items, setItems] = useState<Editable<TuitionIncidentalFeeEditorValue>[]>(() => incidentalFees.map((item, index) => ({ ...item, key: `incidental-${index}` })));

  function updateItem(index: number, values: Partial<TuitionIncidentalFeeEditorValue>) {
    setItems((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...values } : item)));
  }

  return (
    <div className="space-y-3">
      <input name="incidentalFeesMode" type="hidden" value="fields" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-[#0f3d2e]">Additional Fees</h3>
          <p className="mt-1 text-xs text-[#607268]">Add required or optional fees. Icons can come from the media library.</p>
        </div>
        <AddButton label="Add Fee" onClick={() => setItems((current) => [...current, { key: newKey('incidental'), title: '', description: '', amountValue: '', currency: 'USD', frequency: '', isRequired: true, iconKey: '' }])} />
      </div>
      {items.length === 0 ? <p className="rounded-md border border-dashed border-[#b8cec2] bg-[#f8faf9] px-4 py-5 text-sm text-[#607268]">No additional fees yet.</p> : null}
      <div className="grid gap-4">
        {items.map((fee, index) => (
          <div className={panelClassName()} key={fee.key}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h4 className="text-sm font-bold text-[#0f3d2e]">Additional Fee {index + 1}</h4>
              <RemoveButton onClick={() => setItems((current) => current.filter((_, itemIndex) => itemIndex !== index))} title="Remove additional fee" />
            </div>
            <div className="grid gap-4 lg:grid-cols-[minmax(260px,320px)_1fr_150px_120px_160px_140px]">
              <div className="space-y-3">
                <MediaPicker helperText="Choose an image or icon from the media library." initialMedia={media} label="Icon From Media Library" name="incidentalIconMediaId" status="any" value={mediaIdFromIconKey(fee.iconKey)} />
                <div className="space-y-2">
                  <label className={labelClassName()} htmlFor={`incidentalIconKey-${fee.key}`}>Fallback Icon Key</label>
                  <input className={fieldClassName()} id={`incidentalIconKey-${fee.key}`} name="incidentalIconKey" onChange={(event) => updateItem(index, { iconKey: event.target.value })} placeholder="shirt, shield, book, building" value={fallbackIconKey(fee.iconKey)} />
                </div>
              </div>
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`incidentalTitle-${fee.key}`}>Title</label>
                <input className={fieldClassName()} id={`incidentalTitle-${fee.key}`} name="incidentalTitle" onChange={(event) => updateItem(index, { title: event.target.value })} required value={fee.title} />
              </div>
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`incidentalAmount-${fee.key}`}>Amount</label>
                <input className={fieldClassName()} id={`incidentalAmount-${fee.key}`} name="incidentalAmount" onChange={(event) => updateItem(index, { amountValue: event.target.value })} value={fee.amountValue} />
              </div>
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`incidentalCurrency-${fee.key}`}>Currency</label>
                <input className={fieldClassName()} id={`incidentalCurrency-${fee.key}`} name="incidentalCurrency" onChange={(event) => updateItem(index, { currency: event.target.value })} value={fee.currency} />
              </div>
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`incidentalFrequency-${fee.key}`}>Frequency</label>
                <input className={fieldClassName()} id={`incidentalFrequency-${fee.key}`} name="incidentalFrequency" onChange={(event) => updateItem(index, { frequency: event.target.value })} value={fee.frequency} />
              </div>
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`incidentalRequirement-${fee.key}`}>Requirement</label>
                <select className={fieldClassName()} id={`incidentalRequirement-${fee.key}`} name="incidentalRequirement" onChange={(event) => updateItem(index, { isRequired: event.target.value === 'required' })} value={fee.isRequired ? 'required' : 'optional'}>
                  <option value="required">Required</option>
                  <option value="optional">Optional</option>
                </select>
              </div>
              <div className="space-y-2 lg:col-span-6">
                <label className={labelClassName()} htmlFor={`incidentalDescription-${fee.key}`}>Description</label>
                <textarea className={`${fieldClassName()} min-h-20`} id={`incidentalDescription-${fee.key}`} name="incidentalDescription" onChange={(event) => updateItem(index, { description: event.target.value })} value={fee.description} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PaymentTermsEditor({ terms }: { terms: PaymentTermEditorValue[] }) {
  const [items, setItems] = useState<Editable<PaymentTermEditorValue>[]>(() => terms.map((item, index) => ({ ...item, key: `payment-term-${index}` })));

  function updateItem(index: number, values: Partial<PaymentTermEditorValue>) {
    setItems((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...values } : item)));
  }

  return (
    <div className="space-y-3 lg:col-span-2">
      <input name="paymentTermsMode" type="hidden" value="fields" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-bold text-[#0f3d2e]">Payment Terms</h3>
        <AddButton label="Add Payment Term" onClick={() => setItems((current) => [...current, { key: newKey('payment-term'), title: '', description: '', highlight: '', note: '' }])} />
      </div>
      <div className="grid gap-4">
        {items.map((term, index) => (
          <div className={panelClassName()} key={term.key}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h4 className="text-sm font-bold text-[#0f3d2e]">Payment Term {index + 1}</h4>
              <RemoveButton onClick={() => setItems((current) => current.filter((_, itemIndex) => itemIndex !== index))} title="Remove payment term" />
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              {[
                ['Title', 'paymentTermTitle', 'title'],
                ['Description', 'paymentTermDescription', 'description'],
                ['Highlight', 'paymentTermHighlight', 'highlight'],
                ['Note', 'paymentTermNote', 'note'],
              ].map(([label, name, key]) => (
                <div className="space-y-2" key={name}>
                  <label className={labelClassName()} htmlFor={`${name}-${term.key}`}>{label}</label>
                  <input className={fieldClassName()} id={`${name}-${term.key}`} name={name} onChange={(event) => updateItem(index, { [key]: event.target.value })} value={term[key as keyof PaymentTermEditorValue]} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function noteIconMediaId(iconKey: string | undefined) {
  return iconKey?.startsWith('media:') ? iconKey.slice('media:'.length) : '';
}

function ImportantNoteEditor({ media, notes }: { media: MediaPickerItem[]; notes: TitleDescriptionEditorValue[] }) {
  const [items, setItems] = useState<Editable<TitleDescriptionEditorValue>[]>(() =>
    notes.map((item, index) => ({ ...item, key: `important-note-${index}` })),
  );

  function updateItem(index: number, values: Partial<TitleDescriptionEditorValue>) {
    setItems((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...values } : item)));
  }

  return (
    <div className="space-y-3 rounded-md border border-[#d9e5de] bg-[#f8faf9] p-4">
      <input name="policyNotesMode" type="hidden" value="fields" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-[#0f3d2e]">Important Note</h3>
          <p className="mt-1 text-sm leading-6 text-[#607268]">Add each important note with an icon, title, and description.</p>
        </div>
        <AddButton label="Add Note" onClick={() => setItems((current) => [...current, { key: newKey('important-note'), title: '', description: '', iconKey: '' }])} />
      </div>
      {items.length === 0 ? <p className="rounded-md border border-dashed border-[#b8cec2] bg-white px-4 py-5 text-sm text-[#607268]">No important notes yet.</p> : null}
      <div className="grid gap-4">
        {items.map((item, index) => (
          <div className={panelClassName()} key={item.key}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h4 className="text-sm font-bold text-[#0f3d2e]">Important Note {index + 1}</h4>
              <RemoveButton onClick={() => setItems((current) => current.filter((_, itemIndex) => itemIndex !== index))} title="Remove important note" />
            </div>
            <div className="grid gap-4 lg:grid-cols-[minmax(260px,320px)_1fr]">
              <MediaPicker
                helperText="Choose the icon shown beside this important note."
                initialMedia={media}
                label="Icon From Media Library"
                name="policyNoteIconMediaId"
                status="any"
                value={noteIconMediaId(item.iconKey)}
              />
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`policyNoteTitle-${item.key}`}>Title</label>
                <input className={fieldClassName()} id={`policyNoteTitle-${item.key}`} name="policyNoteTitle" onChange={(event) => updateItem(index, { title: event.target.value })} value={item.title} />
              </div>
              <div className="space-y-2 lg:col-span-2">
                <label className={labelClassName()} htmlFor={`policyNoteDescription-${item.key}`}>Description</label>
                <textarea className={`${fieldClassName()} min-h-24`} id={`policyNoteDescription-${item.key}`} name="policyNoteDescription" onChange={(event) => updateItem(index, { description: event.target.value })} value={item.description} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TuitionItemsEditor({
  discountNotes,
  faqs,
  feeRows,
  incidentalFees,
  media,
  paymentTerms,
  policyNotes,
}: TuitionItemsEditorProps) {
  return (
    <div className="space-y-6">
      <input name="faqsMode" type="hidden" value="fields" />
      {faqs.map((faq, index) => (
        <div key={`faq-hidden-${index}`}>
          <input name="faqQuestion" type="hidden" value={faq.question} />
          <input name="faqAnswer" type="hidden" value={faq.answer} />
        </div>
      ))}
      <FeeRowsEditor feeRows={feeRows} />
      <IncidentalFeesEditor incidentalFees={incidentalFees} media={media} />
      <PaymentTermsEditor terms={paymentTerms} />
      <input name="discountNotesMode" type="hidden" value="textarea" />
      <input name="discountNotes" type="hidden" value={discountNotes.map((item) => [item.title, item.description].filter(Boolean).join(' | ')).join('\n')} />
      <ImportantNoteEditor media={media} notes={policyNotes} />
    </div>
  );
}
