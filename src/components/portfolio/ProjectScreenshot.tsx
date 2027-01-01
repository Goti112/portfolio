"use client";

import { useRef } from "react";
import type { ProjectScreenshot as ProjectScreenshotContent } from "@/content/types";

interface ProjectScreenshotProps {
  readonly screenshot: ProjectScreenshotContent;
  readonly enlargeLabel: string;
  readonly closeLabel: string;
}

/** Each screenshot ships as name.webp plus name-640.webp and name-1080.webp for the card. */
function cardSources({ src, width }: ProjectScreenshotContent): string {
  const smaller = [640, 1080].map((size) => `${src.replace(".webp", `-${size}.webp`)} ${size}w`);
  return [...smaller, `${src} ${width}w`].join(", ");
}

export function ProjectScreenshot({ screenshot, enlargeLabel, closeLabel }: ProjectScreenshotProps): React.JSX.Element {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = (): void => dialogRef.current?.showModal();
  const close = (): void => dialogRef.current?.close();

  return (
    <>
      <figure className="project-shot" data-project-shot>
        <button type="button" className="project-shot__screen" onClick={open} aria-haspopup="dialog">
          {/* Static export: screenshots are pre-optimised WebP files, so next/image adds nothing. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={screenshot.src}
            srcSet={cardSources(screenshot)}
            sizes="(max-width: 760px) 82vw, 41vw"
            width={screenshot.width}
            height={screenshot.height}
            alt={screenshot.alt}
            loading="lazy"
            decoding="async"
          />
          <span className="project-shot__zoom">{enlargeLabel}</span>
        </button>
      </figure>
      <dialog
        ref={dialogRef}
        className="project-lightbox"
        aria-label={screenshot.alt}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <button type="button" className="project-lightbox__close" onClick={close}>
          {closeLabel} ✕
        </button>
        {/* Lazy inside a closed dialog: the full-size file is only fetched when someone opens it. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={screenshot.src} width={screenshot.width} height={screenshot.height} alt="" loading="lazy" />
      </dialog>
    </>
  );
}
