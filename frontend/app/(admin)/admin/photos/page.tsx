
'use client';
import { AdminLayoutWrapperNew } from '@/components/common/admin-layout-wrapper';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiClient } from '@/lib/api';
import {
  PhotoModal,
  PhotoThumbnail,
  DetailImage,
  EMPTY_FORM,
  type PhotoFormData,
} from "@/components/admin/photo-admin-components";

// ─────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────
interface Photo {
  _id: string;
  name: string;
  imageUrl: string;
  description?: string;
  createdAt: string;
  updatedAt?: string;
}

// ─────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────
const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

// ─────────────────────────────────────────────────────────────
// PAGE
// ─────────────────────────────────────────────────────────────
export default function PhotosPage() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [filteredPhotos, setFilteredPhotos] = useState<Photo[]>([]);

  const [selectedPhoto, setSelectedPhoto] =
    useState<Photo | null>(null);

  const [search, setSearch] = useState('');

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [initialFormData, setInitialFormData] =
    useState<PhotoFormData>(EMPTY_FORM);

  // ───────────────────────────────────────────────────────────
  // LOAD PHOTOS
  // ───────────────────────────────────────────────────────────
  const loadPhotos = async () => {
    try {
      setLoading(true);
      setError('');

      const data = await apiClient.photos.getPhotos();

      console.log(data)
      setPhotos(data || []);
      setFilteredPhotos(data || []);

      if (data?.length > 0 && !selectedPhoto) {
        setSelectedPhoto(data[0]);
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to fetch photos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPhotos();
  }, []);

  // ───────────────────────────────────────────────────────────
  // SEARCH
  // ───────────────────────────────────────────────────────────
useEffect(() => {
  const query = search.toLowerCase();

  const filtered = photos.filter((photo) => {
    return (
      photo.name.toLowerCase().includes(query) ||
      (photo.description || "").toLowerCase().includes(query)
    );
  });

  setFilteredPhotos(filtered);
}, [search, photos]);
  // ───────────────────────────────────────────────────────────
  // ADD PHOTO
  // ───────────────────────────────────────────────────────────
  const handleAddPhoto = () => {
    setIsEditing(false);
    setInitialFormData(EMPTY_FORM);
    setIsModalOpen(true);
  };

  // ───────────────────────────────────────────────────────────
  // EDIT PHOTO
  // ───────────────────────────────────────────────────────────
  const handleEditPhoto = (photo: Photo) => {
    setIsEditing(true);

    setInitialFormData({
      name: photo.name,
      imageUrl: photo.imageUrl,
      description: photo.description || '',
      imageFile: null,
    });

    setSelectedPhoto(photo);
    setIsModalOpen(true);
  };

  // ───────────────────────────────────────────────────────────
  // SAVE PHOTO
  // ───────────────────────────────────────────────────────────
  const handleSavePhoto = async (data: PhotoFormData) => {
    try {
      if (!data.imageFile && !data.imageUrl?.trim()) {
        alert('Please provide an image file or image URL.');
        return;
      }

      setSaving(true);

      const payload = new window.FormData();
      payload.append('name', data.name);
      payload.append('description', data.description || '');

      if (data.imageFile) {
        payload.append('image', data.imageFile);
      } else {
        payload.append('imageUrl', data.imageUrl);
      }

      if (isEditing && selectedPhoto) {
        const updatedPhoto = await apiClient.photos.updatePhoto(
          selectedPhoto._id,
          payload
        );

        setPhotos((prev) =>
          prev.map((photo) =>
            photo._id === selectedPhoto._id
              ? updatedPhoto
              : photo
          )
        );

        setSelectedPhoto(updatedPhoto);
      } else {
        const createdPhoto = await apiClient.photos.createPhoto(
          payload
        );

        setPhotos((prev) => [createdPhoto, ...prev]);

        setSelectedPhoto(createdPhoto);
      }

      setIsModalOpen(false);
      setInitialFormData(EMPTY_FORM);
    } catch (err: any) {
      alert(err.message || 'Failed to save photo');
    } finally {
      setSaving(false);
    }
  };

  // ───────────────────────────────────────────────────────────
  // DELETE PHOTO
  // ───────────────────────────────────────────────────────────
  const handleDeletePhoto = async (id: string) => {
    const confirmed = confirm(
      'Are you sure you want to delete this photo?'
    );

    if (!confirmed) return;

    try {
      await apiClient.photos.deletePhoto(id);

      const updatedPhotos = photos.filter(
        (photo) => photo._id !== id
      );

      setPhotos(updatedPhotos);
      setFilteredPhotos(updatedPhotos);

      if (selectedPhoto?._id === id) {
        setSelectedPhoto(updatedPhotos[0] || null);
      }
    } catch (err: any) {
      alert(err.message || 'Failed to delete photo');
    }
  };

  return (
    <AdminLayoutWrapperNew>
    <div className="min-h-screen bg-background">
      {/* HEADER */}
      <div className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl tracking-widest font-light">
                PHOTO GALLERY
              </h1>

              <p className="text-sm text-foreground/60 mt-1">
                Manage your uploaded photos
              </p>
            </div>

            <Link href="/admin/dashboard">
              <button className="border border-border px-4 py-2 rounded text-sm">
                Back
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* TOOLBAR */}
      <div className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search photos..."
            className="flex-1 border border-border bg-secondary/40 rounded px-4 py-2 text-sm outline-none"
          />

          <button
            onClick={handleAddPhoto}
            className="bg-foreground text-background px-4 py-2 rounded text-sm"
          >
            ADD PHOTO
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {error && (
          <div className="mb-6 border border-red-500/20 bg-red-500/10 text-red-400 rounded px-4 py-3 text-sm">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* SIDEBAR */}
          <div>
            <div className="border border-border rounded overflow-hidden bg-secondary/30">
              <div className="px-4 py-3 border-b border-border text-xs tracking-wider text-foreground/60">
                PHOTOS ({filteredPhotos.length})
              </div>

              {loading ? (
                <div className="p-8 text-center text-sm text-foreground/60">
                  Loading photos...
                </div>
              ) : filteredPhotos.length === 0 ? (
                <div className="p-8 text-center text-sm text-foreground/60">
                  No photos found
                </div>
              ) : (
                <div className="divide-y divide-border max-h-[700px] overflow-y-auto">
                  {filteredPhotos.map((photo) => (
                    <div
                      key={photo._id}
                      onClick={() => setSelectedPhoto(photo)}
                      className={`p-4 cursor-pointer flex gap-3 transition-colors hover:bg-secondary/50 ${
                        selectedPhoto?._id === photo._id
                          ? 'bg-secondary/60 border-l-2 border-foreground'
                          : ''
                      }`}
                    >
                      <PhotoThumbnail
                        url={photo.imageUrl}
                        name={photo.name}
                      />

                      <div className="min-w-0 flex-1">
                        <p className="text-sm truncate">
                          {photo.name}
                        </p>

                        <p className="text-xs text-foreground/50 truncate mt-1">
                          {photo.description || 'No description'}
                        </p>

                        <p className="text-xs text-foreground/30 mt-1">
                          {formatDate(photo.createdAt)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* DETAILS */}
          <div className="lg:col-span-2">
            {selectedPhoto ? (
              <div className="border border-border rounded bg-secondary/30 p-8">
                <DetailImage
                  url={selectedPhoto.imageUrl}
                  name={selectedPhoto.name}
                />

                <h2 className="text-2xl tracking-widest font-light mb-3">
                  {selectedPhoto.name}
                </h2>

                <p className="text-sm text-foreground/60 leading-relaxed">
                  {selectedPhoto.description ||
                    'No description available'}
                </p>

                <div className="mt-6 space-y-2 text-sm">
                  <p className="text-foreground/40">
                    Uploaded:{' '}
                    {formatDate(selectedPhoto.createdAt)}
                  </p>

                  <a
                    href={selectedPhoto.imageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 break-all hover:underline"
                  >
                    {selectedPhoto.imageUrl}
                  </a>
                </div>

                <div className="flex gap-3 mt-8">
                  <button
                    onClick={() =>
                      handleEditPhoto(selectedPhoto)
                    }
                    className="flex-1 border border-border py-2 rounded text-sm"
                  >
                    Edit Photo
                  </button>

                  <button
                    onClick={() =>
                      handleDeletePhoto(selectedPhoto._id)
                    }
                    className="flex-1 border border-red-500/30 text-red-400 py-2 rounded text-sm hover:bg-red-500/10"
                  >
                    Delete Photo
                  </button>
                </div>
              </div>
            ) : (
              <div className="border border-border rounded bg-secondary/30 p-12 text-center text-foreground/40">
                Select a photo to view details
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MODAL */}
      <PhotoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSavePhoto}
        initialData={initialFormData}
        isEditing={isEditing}
        isSaving={saving}
      />
    </div>
    </AdminLayoutWrapperNew>
  );
}
