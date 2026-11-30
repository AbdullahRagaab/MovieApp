import { useEffect, useRef, useState } from 'react';
import { Play, X } from 'lucide-react';
import { pickTrailer, trailerEmbedUrl } from '../utils/trailer';

/**
 * "Watch trailer" button that opens the trailer in a modal.
 * Renders nothing when the title has no YouTube trailer.
 */
const TrailerButton = ({ videos, title }) => {
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null);
  const video = pickTrailer(videos);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  if (!video) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium bg-primary text-white hover:opacity-90 transition-opacity"
      >
        <Play className="w-5 h-5 fill-white" />
        Watch trailer
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[60] bg-black/80 flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} trailer`}
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close trailer"
              className="absolute -top-10 right-0 p-1 text-white hover:text-gray-300"
            >
              <X className="w-7 h-7" />
            </button>
            <div className="aspect-video bg-black rounded-lg overflow-hidden">
              <iframe
                src={trailerEmbedUrl(video)}
                title={`${title} trailer`}
                className="w-full h-full"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TrailerButton;
