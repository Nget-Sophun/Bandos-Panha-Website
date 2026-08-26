'use client';

import { useRef, useState, type ChangeEvent } from 'react';
import { Upload } from 'lucide-react';

type MediaUploadButtonProps = {
  action: string;
  folders: {
    id: string;
    name: string;
  }[];
  initialFolderId?: string | null;
};

function fieldClassName() {
  return 'w-full rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm text-[#10231b] outline-none transition focus:border-[#00502e] focus:ring-2 focus:ring-[#00502e]/20';
}

export function MediaUploadButton({ action, folders, initialFolderId }: MediaUploadButtonProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function openFilePicker() {
    fileInputRef.current?.click();
  }

  function submitFile(event: ChangeEvent<HTMLInputElement>) {
    if (!event.target.files?.[0]) {
      return;
    }

    setIsSubmitting(true);
    formRef.current?.requestSubmit();
  }

  return (
    <form ref={formRef} action={action} className="flex flex-col gap-3 sm:flex-row sm:items-center" encType="multipart/form-data" method="POST">
      <select aria-label="Upload folder" className={`${fieldClassName()} sm:max-w-xs`} defaultValue={initialFolderId ?? ''} name="folderId">
        <option value="">No folder</option>
        {folders.map((folder) => (
          <option key={folder.id} value={folder.id}>{folder.name}</option>
        ))}
      </select>
      <input
        ref={fileInputRef}
        accept=".avif,.gif,.jpeg,.jpg,.png,.webp,.pdf,image/avif,image/gif,image/jpeg,image/png,image/webp,application/pdf"
        className="sr-only"
        name="file"
        onChange={submitFile}
        type="file"
      />
      <button
        className="inline-flex items-center justify-center gap-2 rounded-md bg-[#00502e] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0f3d2e] disabled:cursor-not-allowed disabled:bg-[#607268]"
        disabled={isSubmitting}
        onClick={openFilePicker}
        type="button"
      >
        <Upload className="h-4 w-4" />
        {isSubmitting ? 'Uploading...' : 'Upload'}
      </button>
    </form>
  );
}
