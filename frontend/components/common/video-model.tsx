'use client';

import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  embedCode: string;
  title: string;
}

export function VideoModal({ isOpen, onClose, embedCode, title }: VideoModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
      return () => {
        document.removeEventListener('keydown', handleEscape);
        document.body.style.overflow = 'unset';
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-4xl bg-background rounded-lg overflow-hidden"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full transition-colors"
          aria-label="Close video"
        >
          <X size={24} />
        </button>

        {/* Video Title */}
        <div className="bg-background/80 backdrop-blur-sm px-6 py-4 border-b border-foreground/20">
          <h2 className="text-foreground text-lg font-light cinematic-text">{title}</h2>
        </div>

        {/* Video Container */}
        <div className="aspect-video bg-black overflow-hidden">
          <div
            dangerouslySetInnerHTML={{ __html: embedCode }}
            className="w-full h-full [&_iframe]:w-full [&_iframe]:h-full"
          />
        </div>

        {/* Footer */}
        <div className="bg-background/80 backdrop-blur-sm px-6 py-3 border-t border-foreground/20">
          <p className="text-foreground/60 text-sm">Press ESC to close</p>
        </div>
      </div>
    </div>
  );
}
