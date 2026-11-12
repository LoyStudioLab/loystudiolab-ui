// @lsl/media · managed by loystudiolab-ui · change upstream, not here.
import { useState } from "react"

import { cn } from "@/lib/utils"

const RATIO = { "16/9": "aspect-video", "4/3": "aspect-[4/3]", "3/2": "aspect-[3/2]", "1/1": "aspect-square", "9/16": "aspect-[9/16]" }

/*
  Figure: a ruled frame for an image, diagram or video, with an optional caption.
  Real screenshots and photos only (W5); diagrams belong in DiagramFrame.
*/
export function Figure({ caption, children, className }) {
  return (
    <figure className={cn("flex flex-col gap-3", className)}>
      <div className="overflow-hidden border-2 border-line bg-paper-alt">{children}</div>
      {caption && <figcaption className="text-sm text-fg-2">{caption}</figcaption>}
    </figure>
  )
}

/*
  Image with a required alt text (A8) and an optional fixed ratio. Lazy by default.
  alt="" only when the image is purely decorative.
*/
export function Image({ src, alt, ratio, fit = "cover", caption, priority = false, className, ...props }) {
  if (import.meta.env?.DEV && alt == null) console.warn("[LSL-A8] Image needs alt text (alt=\"\" only if decorative).")
  const img = (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={cn("block w-full", ratio && RATIO[ratio], ratio && (fit === "contain" ? "object-contain" : "object-cover"), !caption && className)}
      {...props}
    />
  )
  return caption ? <Figure caption={caption} className={className}>{img}</Figure> : img
}

/*
  A device drawn around a real screenshot: "phone" (narrow, thick ruled frame) or
  "browser" (top bar with three square dots, never round ones: S2).
*/
export function DeviceFrame({ kind = "browser", label, children, className }) {
  if (kind === "phone") {
    return (
      <div className={cn("mx-auto w-full max-w-[18rem] border-[6px] border-ink bg-ink", className)} aria-label={label} role={label ? "img" : undefined}>
        <div className="h-5 bg-ink" aria-hidden="true" />
        <div className="overflow-hidden bg-paper">{children}</div>
        <div className="h-6 bg-ink" aria-hidden="true" />
      </div>
    )
  }
  return (
    <div className={cn("border-2 border-ink bg-paper", className)} aria-label={label} role={label ? "img" : undefined}>
      <div className="flex h-8 items-center gap-1.5 border-b-2 border-ink bg-paper-alt px-3" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2.5 border-2 border-ink" />
        ))}
      </div>
      <div className="overflow-hidden">{children}</div>
    </div>
  )
}

/*
  Video that loads nothing until asked (privacy and speed): a poster button first, then
  the player. YouTube uses the no-cookie domain. src: a video file URL instead of youtubeId.
  No triangular play icon: the triangle means Lab (S2), so the button says what it does.
*/
export function VideoEmbed({ youtubeId, src, title, poster, ratio = "16/9", className }) {
  const [on, setOn] = useState(false)
  return (
    <div className={cn("relative w-full overflow-hidden border-2 border-line bg-ink", RATIO[ratio], className)}>
      {on ? (
        youtubeId ? (
          <iframe
            className="absolute inset-0 size-full"
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <video className="absolute inset-0 size-full object-cover" src={src} controls autoPlay playsInline title={title} />
        )
      ) : (
        <button type="button" onClick={() => setOn(true)} className="group absolute inset-0 grid size-full place-items-center">
          {poster && <img src={poster} alt="" className="absolute inset-0 size-full object-cover opacity-80" />}
          <span className="relative inline-flex items-center gap-2 border-2 border-paper bg-ink px-5 py-3 font-body text-sm font-semibold uppercase tracking-[0.06em] text-paper transition-colors group-hover:bg-paper group-hover:text-ink">
            Play video: {title}
          </span>
        </button>
      )}
    </div>
  )
}
