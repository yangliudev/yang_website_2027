import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function ArrowUpRight(props: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

export function ArrowLeft(props: IconProps) {
  return <ArrowRight {...props} style={{ transform: "scaleX(-1)" }} />;
}

/** A paw print, for Doggopedia's cover. */
export function PawGlyph(props: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" aria-hidden {...props}>
      <ellipse cx="18" cy="26" rx="5.5" ry="7" transform="rotate(-18 18 26)" />
      <ellipse cx="27.5" cy="17" rx="5.5" ry="7.5" transform="rotate(-6 27.5 17)" />
      <ellipse cx="38.5" cy="17" rx="5.5" ry="7.5" transform="rotate(6 38.5 17)" />
      <ellipse cx="48" cy="26" rx="5.5" ry="7" transform="rotate(18 48 26)" />
      <path d="M33 31c-7 0-14.5 9.5-14.5 15.5 0 5 3.8 7.5 8.4 7.5 2.6 0 4.2-1.4 6.1-1.4s3.5 1.4 6.1 1.4c4.6 0 8.4-2.5 8.4-7.5C47.5 40.5 40 31 33 31Z" />
    </svg>
  );
}

/** An eye with a spark, for AI Sight's cover. */
export function SightGlyph(props: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path d="M6 34s9.5-16 26-16 26 16 26 16-9.5 16-26 16S6 34 6 34Z" />
      <circle cx="32" cy="34" r="7.5" />
      <path
        d="M50 6c.7 3.6 1.9 4.8 5.5 5.5-3.6.7-4.8 1.9-5.5 5.5-.7-3.6-1.9-4.8-5.5-5.5C48.1 10.8 49.3 9.6 50 6Z"
        fill="currentColor"
        strokeWidth={1.5}
      />
    </svg>
  );
}
