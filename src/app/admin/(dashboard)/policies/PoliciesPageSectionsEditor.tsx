'use client';

import { Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';

import { MediaPicker, type MediaPickerItem } from '@/components/admin/MediaPicker';
import type { PoliciesPageCategory, PoliciesPageIntroBadge, PoliciesPageSubcategory } from '@/lib/about-content';

type Editable<T> = T & { key: string };

function fieldClassName() {
  return 'w-full rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm text-[#10231b] outline-none transition focus:border-[#00502e] focus:ring-2 focus:ring-[#00502e]/20 disabled:bg-[#edf3ef]';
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

function AddButton({ disabled, label, onClick }: { disabled: boolean; label: string; onClick: () => void }) {
  return (
    <button
      className="inline-flex items-center gap-2 rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm font-semibold text-[#0f3d2e] transition hover:bg-[#f2f6f3] disabled:cursor-not-allowed disabled:bg-[#edf3ef] disabled:text-[#607268]"
      disabled={disabled}
      onClick={onClick}
      type="button"
    >
      <Plus className="h-4 w-4" />
      {label}
    </button>
  );
}

function RemoveButton({ disabled, onClick, title }: { disabled: boolean; onClick: () => void; title: string }) {
  return (
    <button
      className="rounded-md border border-[#e5c6c6] bg-white p-2 text-[#9c2b2b] transition hover:bg-red-50 disabled:cursor-not-allowed disabled:bg-[#edf3ef] disabled:text-[#607268]"
      disabled={disabled}
      onClick={onClick}
      title={title}
      type="button"
    >
      <Trash2 className="h-4 w-4" />
    </button>
  );
}

export function PolicyIntroBadgesEditor({
  badges,
  canUpdate,
  media,
}: {
  badges: PoliciesPageIntroBadge[];
  canUpdate: boolean;
  media: MediaPickerItem[];
}) {
  const [items, setItems] = useState<Editable<PoliciesPageIntroBadge>[]>(() =>
    badges.map((badge, index) => ({ ...badge, key: `badge-${index}` })),
  );

  function updateItem(index: number, values: Partial<PoliciesPageIntroBadge>) {
    setItems((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...values } : item)));
  }

  return (
    <div className="space-y-3 lg:col-span-2">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-[#0f3d2e]">Intro Badges</h3>
          <p className="mt-1 text-xs text-[#607268]">Choose badge icons from the Media Library.</p>
        </div>
        <AddButton
          disabled={!canUpdate}
          label="Add Badge"
          onClick={() => setItems((current) => [...current, { key: newKey('badge'), iconKey: 'verified', iconImageId: null, label: '' }])}
        />
      </div>
      {items.length === 0 ? <p className="rounded-md border border-dashed border-[#b8cec2] bg-[#f8faf9] px-4 py-5 text-sm text-[#607268]">No badges yet.</p> : null}
      <div className="grid gap-4">
        {items.map((badge, index) => (
          <div className={panelClassName()} key={badge.key}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h4 className="text-sm font-bold text-[#0f3d2e]">Badge {index + 1}</h4>
              <RemoveButton disabled={!canUpdate} onClick={() => setItems((current) => current.filter((_, itemIndex) => itemIndex !== index))} title="Remove badge" />
            </div>
            <div className="grid gap-4 lg:grid-cols-[minmax(240px,320px)_1fr]">
              <MediaPicker allowUpload={canUpdate} initialMedia={media} label="Icon From Media Library" name="introBadgeIconImageId" status="any" value={badge.iconImageId ?? ''} />
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`introBadgeLabel-${badge.key}`}>Label</label>
                <input
                  className={fieldClassName()}
                  disabled={!canUpdate}
                  id={`introBadgeLabel-${badge.key}`}
                  name="introBadgeLabel"
                  onChange={(event) => updateItem(index, { label: event.target.value })}
                  value={badge.label}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

type EditablePolicySubcategory = Editable<PoliciesPageSubcategory>;
type EditablePolicyCategory = Omit<PoliciesPageCategory, 'subcategories'> & {
  key: string;
  subcategories: EditablePolicySubcategory[];
};

function emptySubcategory(): EditablePolicySubcategory {
  return {
    key: newKey('policy-subcategory'),
    title: '',
    description: '',
    documentMediaId: null,
  };
}

function emptyCategory(): EditablePolicyCategory {
  return {
    key: newKey('policy-category'),
    title: '',
    subcategories: [emptySubcategory()],
  };
}

export function PolicyCategoriesEditor({
  canUpdate,
  categories,
  media,
}: {
  canUpdate: boolean;
  categories: PoliciesPageCategory[];
  media: MediaPickerItem[];
}) {
  const [items, setItems] = useState<EditablePolicyCategory[]>(() =>
    categories.map((category, categoryIndex) => ({
      ...category,
      key: `policy-category-${categoryIndex}`,
      subcategories: category.subcategories.map((subcategory, subcategoryIndex) => ({
        ...subcategory,
        key: `policy-subcategory-${categoryIndex}-${subcategoryIndex}`,
      })),
    })),
  );

  function updateCategory(categoryIndex: number, values: Partial<Pick<PoliciesPageCategory, 'title'>>) {
    setItems((current) => current.map((item, itemIndex) => (itemIndex === categoryIndex ? { ...item, ...values } : item)));
  }

  function addSubcategory(categoryIndex: number) {
    setItems((current) =>
      current.map((item, itemIndex) =>
        itemIndex === categoryIndex ? { ...item, subcategories: [...item.subcategories, emptySubcategory()] } : item,
      ),
    );
  }

  function updateSubcategory(categoryIndex: number, subcategoryIndex: number, values: Partial<PoliciesPageSubcategory>) {
    setItems((current) =>
      current.map((item, itemIndex) =>
        itemIndex === categoryIndex
          ? {
              ...item,
              subcategories: item.subcategories.map((subcategory, nestedIndex) =>
                nestedIndex === subcategoryIndex ? { ...subcategory, ...values } : subcategory,
              ),
            }
          : item,
      ),
    );
  }

  function removeSubcategory(categoryIndex: number, subcategoryIndex: number) {
    setItems((current) =>
      current.map((item, itemIndex) =>
        itemIndex === categoryIndex
          ? { ...item, subcategories: item.subcategories.filter((_, nestedIndex) => nestedIndex !== subcategoryIndex) }
          : item,
      ),
    );
  }

  return (
    <div className="space-y-4 lg:col-span-2">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-[#0f3d2e]">Main Categories</h3>
          <p className="mt-1 text-xs leading-5 text-[#607268]">Each main category can contain multiple subcategories with descriptions and attachment documents.</p>
        </div>
        <AddButton disabled={!canUpdate} label="Add Main Category" onClick={() => setItems((current) => [...current, emptyCategory()])} />
      </div>

      {items.length === 0 ? <p className="rounded-md border border-dashed border-[#b8cec2] bg-[#f8faf9] px-4 py-5 text-sm text-[#607268]">No categories yet.</p> : null}

      <div className="space-y-5">
        {items.map((category, categoryIndex) => (
          <div className="rounded-lg border border-[#d9e5de] bg-white p-4" key={category.key}>
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
              <div>
                <h4 className="text-sm font-bold text-[#0f3d2e]">Main Category {categoryIndex + 1}</h4>
                <p className="mt-1 text-xs text-[#607268]">Shown as a numbered section on the public Policies & Terms page.</p>
              </div>
              <RemoveButton disabled={!canUpdate} onClick={() => setItems((current) => current.filter((_, itemIndex) => itemIndex !== categoryIndex))} title="Remove main category" />
            </div>

            <div className="space-y-2">
              <label className={labelClassName()} htmlFor={`policyCategoryTitle-${category.key}`}>Main Category Title</label>
              <input
                className={fieldClassName()}
                disabled={!canUpdate}
                id={`policyCategoryTitle-${category.key}`}
                name="policyCategoryTitle"
                onChange={(event) => updateCategory(categoryIndex, { title: event.target.value })}
                value={category.title}
              />
            </div>

            <div className="mt-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h5 className="text-sm font-bold text-[#0f3d2e]">Subcategories</h5>
                <AddButton disabled={!canUpdate} label="Add Subcategory" onClick={() => addSubcategory(categoryIndex)} />
              </div>

              {category.subcategories.length === 0 ? <p className="rounded-md border border-dashed border-[#b8cec2] bg-[#f8faf9] px-4 py-5 text-sm text-[#607268]">No subcategories yet.</p> : null}

              <div className="space-y-4">
                {category.subcategories.map((subcategory, subcategoryIndex) => (
                  <div className={panelClassName()} key={subcategory.key}>
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <h6 className="text-sm font-bold text-[#0f3d2e]">
                        Subcategory {categoryIndex + 1}.{subcategoryIndex + 1}
                      </h6>
                      <RemoveButton disabled={!canUpdate} onClick={() => removeSubcategory(categoryIndex, subcategoryIndex)} title="Remove subcategory" />
                    </div>

                    <input name="policySubcategoryParentIndex" type="hidden" value={categoryIndex} />
                    <div className="grid gap-4 lg:grid-cols-2">
                      <div className="space-y-2">
                        <label className={labelClassName()} htmlFor={`policySubcategoryTitle-${subcategory.key}`}>Title</label>
                        <input
                          className={fieldClassName()}
                          disabled={!canUpdate}
                          id={`policySubcategoryTitle-${subcategory.key}`}
                          name="policySubcategoryTitle"
                          onChange={(event) => updateSubcategory(categoryIndex, subcategoryIndex, { title: event.target.value })}
                          value={subcategory.title}
                        />
                      </div>
                      <MediaPicker
                        allowUpload={canUpdate}
                        initialMedia={media}
                        label="Attachment Document"
                        mode="document"
                        name="policySubcategoryDocumentMediaId"
                        status="any"
                        value={subcategory.documentMediaId ?? ''}
                      />
                      <div className="space-y-2 lg:col-span-2">
                        <label className={labelClassName()} htmlFor={`policySubcategoryDescription-${subcategory.key}`}>Description</label>
                        <textarea
                          className={`${fieldClassName()} min-h-28`}
                          disabled={!canUpdate}
                          id={`policySubcategoryDescription-${subcategory.key}`}
                          name="policySubcategoryDescription"
                          onChange={(event) => updateSubcategory(categoryIndex, subcategoryIndex, { description: event.target.value })}
                          value={subcategory.description}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
