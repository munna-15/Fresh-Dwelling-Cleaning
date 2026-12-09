"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Sparkles } from "lucide-react";

const dev = process.env.NODE_ENV !== "production";

const IMAGE_EXTENSIONS = [
  "webp",
  "png",
  "jpg",
  "jpeg",
  "avif",
  "gif",
  "svg",
] as const;

const IMAGE_EXT_REGEX = /\.(webp|png|jpe?g|avif|gif|svg)$/i;

interface Props {
  file: string;
  alternatives?: string[];
  name: string;
  size: string;
  className?: string;
  ratio?: string;
  tone?: "default" | "before" | "dark";
  priority?: boolean;
  corner?: boolean;
  fallbackFile?: string;
}

const getSrc = (value: string) => {
  if (
    value.startsWith("http://") ||
    value.startsWith("https://") ||
    value.startsWith("/")
  ) {
    return value;
  }

  return `/images/${value}`;
};

const stripQuery = (value: string) => {
  const match = value.match(/^([^?#]*)(.*)$/);
  return { path: match?.[1] ?? value, suffix: match?.[2] ?? "" };
};

const expandCandidate = (value: string): string[] => {
  if (!value) return [];

  if (value.startsWith("http://") || value.startsWith("https://")) {
    return [value];
  }

  const { path, suffix } = stripQuery(value);
  const hasExt = IMAGE_EXT_REGEX.test(path);
  const base = hasExt ? path.replace(IMAGE_EXT_REGEX, "") : path;

  const variants: string[] = [];

  if (hasExt) variants.push(`${path}${suffix}`);

  for (const ext of IMAGE_EXTENSIONS) {
    const next = `${base}.${ext}${suffix}`;
    if (!variants.includes(next)) variants.push(next);
  }

  return variants;
};

export default function Placeholder({
  file,
  alternatives = [],
  name,
  size,
  className = "",
  ratio = "aspect-[4/3]",
  tone = "default",
  priority = false,
  corner = false,
  fallbackFile,
}: Props) {
  // alternatives array er identity proti render e change hoy (slice() etc),
  // tai string key diye stable kora hoyeche.
  const altKey = alternatives.join("|");

  const candidates = useMemo(() => {
    const list = [file, ...altKey.split("|")]
      .filter(Boolean)
      .flatMap(expandCandidate);

    return Array.from(new Set(list));
  }, [file, altKey]);

  const fallbackCandidates = useMemo(
    () =>
      fallbackFile ? Array.from(new Set(expandCandidate(fallbackFile))) : [],
    [fallbackFile],
  );

  const [index, setIndex] = useState(0);
  const [fallbackIndex, setFallbackIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [fallbackActive, setFallbackActive] = useState(false);
  const [failed, setFailed] = useState(false);

  const imgRef = useRef<HTMLImageElement | null>(null);

  const dark = tone === "dark";

  const bg =
    tone === "before" ? "bg-stone-300" : dark ? "bg-brand-dark" : "bg-soft";

  const mesh = dark
    ? "radial-gradient(55% 70% at 15% 20%, rgb(var(--accent-rgb)/.35), transparent 70%), radial-gradient(60% 80% at 90% 85%, rgb(var(--brand-rgb)/.75), transparent 70%), linear-gradient(135deg, rgb(var(--brand-dark-rgb)), rgb(var(--ink-rgb)))"
    : tone === "before"
      ? "radial-gradient(70% 70% at 30% 30%, rgba(120,113,108,.35), transparent 70%)"
      : "radial-gradient(60% 70% at 15% 15%, rgb(var(--accent-rgb)/.28), transparent 70%), radial-gradient(70% 80% at 90% 95%, rgb(var(--brand-rgb)/.22), transparent 70%)";

  const currentFile = fallbackActive
    ? fallbackCandidates[fallbackIndex]
    : candidates[index];

  const imageSrc = currentFile ? getSrc(currentFile) : "";

  const handleError = () => {
    setLoaded(false);

    if (!fallbackActive && index < candidates.length - 1) {
      setIndex((current) => current + 1);
      return;
    }

    if (!fallbackActive && fallbackCandidates.length > 0) {
      setFallbackActive(true);
      setFallbackIndex(0);
      return;
    }

    if (fallbackActive && fallbackIndex < fallbackCandidates.length - 1) {
      setFallbackIndex((current) => current + 1);
      return;
    }

    setFailed(true);
  };

  // Refresh / SSR fix:
  // Hydration er age image load ba fail hoye gele onLoad/onError miss hoy.
  // Tai mount e (ar src change e) img.complete check kore state sync kori.
  useEffect(() => {
    const img = imgRef.current;
    if (!img || !img.complete) return;

    if (img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      handleError();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imageSrc]);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-md ${bg} ${ratio} ${className}`}
    >
      {!loaded && (
        <div
          className="absolute inset-0 z-0 flex flex-col items-center justify-center gap-2 p-4 text-center"
          style={{ backgroundImage: mesh }}
        >
          {!corner && (
            <span
              className={`rounded-full p-3 shadow-sm ring-1 ${
                dark
                  ? "bg-white/10 text-accent ring-white/20"
                  : "bg-white/80 text-brand ring-ink/5"
              }`}
              aria-hidden
            >
              <Sparkles size={18} />
            </span>
          )}

          {dev && (
            <p className="absolute bottom-2 left-2 rounded bg-black/50 px-2 py-1 text-[10px] text-white/90">
              DEV · {currentFile ?? "No image"} · {size}
            </p>
          )}
        </div>
      )}

      {!failed && imageSrc && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={imageSrc}
          ref={imgRef}
          src={imageSrc}
          alt={name}
          loading={priority ? "eager" : "lazy"}
          onLoad={() => setLoaded(true)}
          onError={handleError}
          className={`absolute inset-0 z-0 h-full w-full object-cover transition-opacity duration-500 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}
