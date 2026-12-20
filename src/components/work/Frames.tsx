import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { FramedShot } from "@/content/client-work";

/** Minimal browser chrome: three dots and the address bar. */
export function BrowserFrame({
  address,
  children,
  className,
  style,
}: {
  address: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={`shot-frame ${className ?? ""}`} style={style}>
      <div className="shot-frame__bar" aria-hidden>
        <span className="shot-frame__dot" />
        <span className="shot-frame__dot" />
        <span className="shot-frame__dot" />
        <span className="shot-frame__url">{address}</span>
      </div>
      {children}
    </div>
  );
}

/** A first-screen capture at its natural ratio inside a browser frame. */
export function BrowserShot({
  shot,
  address,
  sizes,
  eager,
  className,
}: {
  shot: FramedShot;
  address: string;
  sizes: string;
  /** The page's LCP image: fetched first, never lazy. */
  eager?: boolean;
  className?: string;
}) {
  return (
    <BrowserFrame address={address} className={className}>
      <Image
        src={shot.src}
        width={shot.width}
        height={shot.height}
        alt={shot.alt}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        className="block h-auto w-full"
      />
    </BrowserFrame>
  );
}

/**
 * Full-page capture in a fixed-ratio window; it scrolls top → bottom while
 * the nearest `.scroll-trigger` ancestor is hovered or keyboard-focused.
 * The glide lasts longer for longer pages.
 */
export function ScrollShot({
  shot,
  ratio,
  sizes,
}: {
  shot: FramedShot;
  ratio: string;
  sizes: string;
}) {
  const seconds = Math.min(12, Math.max(5, (shot.height / shot.width) * 1.6));
  return (
    <div
      className="scroll-shot"
      style={{ aspectRatio: ratio, "--scroll-dur": `${seconds.toFixed(1)}s` } as CSSProperties}
    >
      <Image
        src={shot.src}
        width={shot.width}
        height={shot.height}
        alt={shot.alt}
        sizes={sizes}
      />
    </div>
  );
}

export function PhoneFrame({
  shot,
  sizes,
  className,
  style,
}: {
  shot: FramedShot;
  sizes: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={`phone-frame ${className ?? ""}`} style={style}>
      <div className="phone-frame__screen">
        <Image
          src={shot.src}
          width={shot.width}
          height={shot.height}
          alt={shot.alt}
          sizes={sizes}
        />
      </div>
    </div>
  );
}
