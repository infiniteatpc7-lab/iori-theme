export interface ElementorNode {
  id: string;
  elType: "section" | "column" | "container" | "widget";
  isInner?: boolean;
  widgetType?: string;
  settings: Record<string, unknown>;
  elements?: ElementorNode[];
}

export function str(val: unknown, fallback = ""): string {
  if (typeof val === "string") return val;
  if (typeof val === "number") return String(val);
  return fallback;
}

export function getImgUrl(val: unknown, fallback = ""): string {
  if (val && typeof val === "object" && "url" in val) {
    const u = (val as { url?: string }).url;
    if (typeof u === "string" && u.length > 0) return u;
  }
  if (typeof val === "string" && val.length > 0) return val;
  return fallback;
}

export function getLinkUrl(val: unknown, fallback = "#"): string {
  let url = fallback;
  if (val && typeof val === "object" && "url" in val) {
    const u = (val as { url?: string }).url;
    if (typeof u === "string" && u.length > 0) url = u;
  } else if (typeof val === "string" && val.length > 0) {
    url = val;
  }
  // Map internal WP demo URLs to local Next.js routes
  if (url.startsWith("https://jthemes.net/themes/wp/iori")) {
    const path = url.replace("https://jthemes.net/themes/wp/iori", "");
    return path.length > 0 ? path.replace(/\/$/, "") || "/" : "/";
  }
  return url;
}

export function arr(val: unknown): Record<string, unknown>[] {
  return Array.isArray(val) ? (val as Record<string, unknown>[]) : [];
}

export function SafeImg({
  src,
  alt = "iori",
  className,
  style,
}: {
  src: unknown;
  alt?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const url = typeof src === "string" ? src : getImgUrl(src);
  if (!url) return null;
  return <img src={url} alt={alt} className={className} style={style} />;
}

export function ArrowRightIcon({ className = "w-6 h-6 icon-16 ml-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M14 5l7 7m0 0l-7 7m7-7H3"
      />
    </svg>
  );
}

export function CheckIcon({ className = "w-6 h-6 icon-16" }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}
