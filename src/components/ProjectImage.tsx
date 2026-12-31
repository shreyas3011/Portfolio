"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface ProjectImageProps {
  src?: string;
  alt: string;
  placeholderLabel: string;
  className?: string;
  sizes?: string;
}

function isPlaceholder(value?: string): boolean {
  return Boolean(value?.trim() && /^\[ADD(?:\s*:[^\]]*)?\]$/i.test(value.trim()));
}

export function ProjectImage({
  src,
  alt,
  placeholderLabel,
  className = "block aspect-video w-full overflow-hidden rounded-lg border border-rule bg-surface",
  sizes = "(min-width: 896px) 832px, 100vw",
}: ProjectImageProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const isDevPlaceholder = isPlaceholder(src) && process.env.NODE_ENV !== "production";

  useEffect(() => {
    if (!open) {
      return;
    }

    const trigger = triggerRef.current;
    closeRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      trigger?.focus();
    };
  }, [open]);

  if (!src || (isPlaceholder(src) && !isDevPlaceholder)) {
    return null;
  }

  if (isDevPlaceholder) {
    return (
      <div
        role="img"
        aria-label={`${placeholderLabel} screenshot placeholder`}
        className={`flex aspect-video items-center justify-center rounded-lg border border-dashed border-rule bg-surface px-6 text-center text-sm text-ink-muted ${className}`}
      >
        Screenshot placeholder: {placeholderLabel}
      </div>
    );
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label={`Enlarge image: ${alt}`}
        onClick={() => setOpen(true)}
        className={`block overflow-hidden rounded-lg border border-rule bg-surface focus-visible:outline-offset-4 ${className}`}
      >
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={675}
          sizes={sizes}
          className="h-full w-full object-cover"
        />
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Enlarged image: ${alt}`}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/90 p-4 sm:p-8"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setOpen(false);
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Tab") {
              event.preventDefault();
              closeRef.current?.focus();
            }
          }}
        >
          <div className="relative w-full max-w-6xl">
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              className="mb-3 rounded-md border border-white/30 bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800"
            >
              Close image
            </button>
            <Image
              src={src}
              alt={alt}
              width={1600}
              height={900}
              sizes="100vw"
              className="max-h-[82vh] w-full rounded-lg object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
