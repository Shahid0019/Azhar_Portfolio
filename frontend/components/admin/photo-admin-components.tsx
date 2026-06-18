'use client';

import { useEffect, useState, type FormEvent } from 'react';

export interface PhotoFormData {
  name: string;
  imageUrl: string;
  description: string;
  imageFile?: File | null;
}

export const EMPTY_FORM: PhotoFormData = {
  name: '',
  imageUrl: '',
  description: '',
  imageFile: null,
};

export function PhotoThumbnail({
  url,
  name,
}: {
  url: string;
  name: string;
}) {
  const [error, setError] = useState(false);

  return (
    <div className="w-14 h-14 rounded overflow-hidden border border-border bg-secondary/40 flex-shrink-0">
      {error ? (
        <div className="w-full h-full flex items-center justify-center text-xs text-foreground/40">
          N/A
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={url}
          alt={name}
          className="w-full h-full object-cover"
          onError={() => setError(true)}
        />
      )}
    </div>
  );
}

export function DetailImage({
  url,
  name,
}: {
  url: string;
  name: string;
}) {
  const [error, setError] = useState(false);

  return (
    <div className="w-full aspect-video rounded overflow-hidden border border-border bg-secondary/40 mb-6">
      {error ? (
        <div className="w-full h-full flex items-center justify-center text-sm text-foreground/40">
          Image unavailable
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={url}
          alt={name}
          className="w-full h-full object-cover"
          onError={() => setError(true)}
        />
      )}
    </div>
  );
}

interface PhotoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: PhotoFormData) => Promise<void>;
  initialData: PhotoFormData;
  isEditing: boolean;
  isSaving: boolean;
}

export function PhotoModal({
  isOpen,
  onClose,
  onSave,
  initialData,
  isEditing,
  isSaving,
}: PhotoModalProps) {
  const [form, setForm] = useState<PhotoFormData>(EMPTY_FORM);

  useEffect(() => {
    if (isOpen) {
      setForm(initialData);
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await onSave(form);

    if (!isEditing) {
      setForm(EMPTY_FORM);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded border border-border bg-background p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg tracking-widest font-light">
            {isEditing ? 'EDIT PHOTO' : 'ADD PHOTO'}
          </h2>

          <button
            onClick={onClose}
            className="text-sm text-foreground/60 hover:text-foreground"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs mb-2 text-foreground/60 tracking-wider">
              NAME
            </label>

            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border border-border bg-secondary/40 rounded px-3 py-2 text-sm outline-none"
              placeholder="Photo name"
            />
          </div>

          <div>
            <label className="block text-xs mb-2 text-foreground/60 tracking-wider">
              IMAGE URL
            </label>

            <input
              type="url"
              value={form.imageUrl}
              onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
              className="w-full border border-border bg-secondary/40 rounded px-3 py-2 text-sm outline-none"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div>
            <label className="block text-xs mb-2 text-foreground/60 tracking-wider">
              IMAGE FILE
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setForm({ ...form, imageFile: e.target.files?.[0] ?? null })}
              className="w-full border border-border bg-secondary/40 rounded px-3 py-2 text-sm outline-none"
            />
          </div>

          <div>
            <label className="block text-xs mb-2 text-foreground/60 tracking-wider">
              DESCRIPTION
            </label>

            <textarea
              rows={4}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full border border-border bg-secondary/40 rounded px-3 py-2 text-sm outline-none resize-none"
              placeholder="Optional description"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-border py-2 rounded text-sm"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSaving}
              className="flex-1 bg-foreground text-background py-2 rounded text-sm disabled:opacity-50"
            >
              {isSaving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
