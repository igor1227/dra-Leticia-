import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryPhoto } from '../data/expertData';
import { ResilientImage } from './ResilientImage';

interface ResultsLightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
  showCaption?: boolean;
}

export function ResultsLightbox({
  photos,
  activeIndex,
  onClose,
  onSelectIndex,
  showCaption = true,
}: ResultsLightboxProps) {
  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + photos.length) % photos.length);
      } else if (event.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % photos.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, photos.length, onClose, onSelectIndex]);

  if (!isOpen || activeIndex === null) {
    return null;
  }

  const currentPhoto = photos[activeIndex];
  const handlePrev = () =>
    onSelectIndex((activeIndex - 1 + photos.length) % photos.length);
  const handleNext = () =>
    onSelectIndex((activeIndex + 1) % photos.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Visualização ampliada da imagem"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A241E]/92 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full flex items-center justify-between mb-3 text-[#FCFBF9]">
          <span className="text-sm tabular-nums tracking-wide text-[#FCFBF9]/85">
            {activeIndex + 1} / {photos.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar imagem ampliada"
            className="flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-[#F5F0E8] text-[#2A241E] border border-[#DFD5C7] hover:bg-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative w-full overflow-hidden rounded-2xl bg-[#2A241E] border border-[#F5F0E8]/20 shadow-2xl">
          <ResilientImage
            src={currentPhoto.src}
            alt={currentPhoto.alt}
            loading="eager"
            className="w-full max-h-[75vh] object-contain mx-auto bg-[#1F1A15]"
          />

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Imagem anterior"
                className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-[#FCFBF9]/90 text-[#2A241E] border border-[#DFD5C7] hover:bg-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Próxima imagem"
                className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-[#FCFBF9]/90 text-[#2A241E] border border-[#DFD5C7] hover:bg-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {showCaption && currentPhoto.caption && (
          <p className="mt-4 text-sm sm:text-base text-[#F5F0E8]/90 text-left w-full max-w-2xl">
            {currentPhoto.caption}
          </p>
        )}
      </div>
    </div>
  );
}
