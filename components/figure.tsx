"use client";
import Image from "next/image";
import { useRef } from "react";
import { ZoomIn } from "lucide-react";

export function Screenshot({
  src,
  alt,
  caption,
  height,
}: {
  src: string;
  alt: string;
  caption: string;
  height: number;
}) {
  const viewer = useRef<HTMLDialogElement>(null);
  return (
    <figure className="plate">
      <button
        className="caseimage"
        aria-haspopup="dialog"
        aria-label={"Enlarge " + alt}
        onClick={() => viewer.current?.showModal()}
      >
        <Image
          unoptimized
          src={src}
          width={1440}
          height={height}
          alt={alt}
          className="w-full h-auto"
        />
        <span>
          <ZoomIn size={18} /> Enlarge
        </span>
      </button>
      <figcaption>
        <small>Fig. 01</small>
        {caption}
      </figcaption>
      <dialog ref={viewer} aria-label={alt}>
        <form method="dialog">
          <a href={src}>Original PNG ↗</a>
          <button>Close ×</button>
        </form>
        <div
          tabIndex={0}
          role="region"
          aria-label="Scrollable full resolution screenshot"
        >
          <Image
            unoptimized
            src={src}
            width={1440}
            height={height}
            alt={alt}
            className="max-w-none h-auto"
          />
        </div>
      </dialog>
    </figure>
  );
}
