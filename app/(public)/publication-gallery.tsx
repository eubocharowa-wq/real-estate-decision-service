"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";

import { brandAssetSrc } from "../../src/site-content/brand-assets";
import type { EditorialSlide } from "../../src/site-content/editorial-publications";

type PublicationGalleryProps = Readonly<{
  title: string;
  slides: readonly EditorialSlide[];
  compact?: boolean;
}>;

export function PublicationGallery({
  title,
  slides,
  compact = false,
}: PublicationGalleryProps) {
  const cover = slides[0];
  const dialogTitleId = useId();
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setIndex((current) => (current + 1) % slides.length);
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setIndex((current) => (current - 1 + slides.length) % slides.length);
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = [
        ...dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], [tabindex]:not([tabindex="-1"])',
        ),
      ].filter((element) => !element.hasAttribute("disabled"));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const openButton = openButtonRef.current;
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      openButton?.focus();
    };
  }, [open, slides.length]);

  if (!cover) return null;

  const current = slides[index] ?? cover;
  const openLabel =
    slides.length > 1
      ? `Открыть карусель: ${title}, ${slides.length} слайдов`
      : `Открыть изображение: ${title}`;

  return (
    <div
      className={
        compact ? "publication-gallery publication-gallery-compact" : "publication-gallery"
      }
    >
      <button
        ref={openButtonRef}
        type="button"
        className="publication-cover-button"
        onClick={() => {
          setIndex(0);
          setOpen(true);
        }}
        aria-haspopup="dialog"
        aria-label={openLabel}
      >
        <Image
          src={brandAssetSrc(cover.src)}
          alt={cover.alt}
          width={cover.width}
          height={cover.height}
          loading="lazy"
        />
      </button>
      {slides.length > 1 ? (
        <p className="publication-slide-count">
          Карусель из {slides.length} слайдов. Откройте обложку, чтобы листать.
        </p>
      ) : null}

      {open ? (
        <div
          className="publication-lightbox"
          role="presentation"
          onClick={() => setOpen(false)}
        >
          <div
            ref={dialogRef}
            className="publication-lightbox-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby={dialogTitleId}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="publication-lightbox-toolbar">
              <h3 id={dialogTitleId}>{title}</h3>
              <button
                ref={closeButtonRef}
                type="button"
                className="publication-lightbox-close"
                onClick={() => setOpen(false)}
              >
                Закрыть
              </button>
            </div>
            <Image
              src={brandAssetSrc(current.src)}
              alt={current.alt}
              width={current.width}
              height={current.height}
            />
            <div className="publication-lightbox-controls">
              {slides.length > 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setIndex(
                      (currentIndex) =>
                        (currentIndex - 1 + slides.length) % slides.length,
                    )
                  }
                >
                  Предыдущий слайд
                </button>
              ) : null}
              <p aria-live="polite">
                Слайд {index + 1} из {slides.length}
              </p>
              {slides.length > 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setIndex(
                      (currentIndex) => (currentIndex + 1) % slides.length,
                    )
                  }
                >
                  Следующий слайд
                </button>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
