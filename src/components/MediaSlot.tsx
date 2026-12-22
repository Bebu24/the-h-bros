import Image from "next/image";

/** Muestra un bloque con la proporción de la foto mientras no haya src. */
export default function MediaSlot({
  src,
  alt = "",
  nota,
  ratio = "4 / 5",
  className = "",
  priority = false,
}: {
  src?: string;
  alt?: string;
  nota?: string;
  ratio?: string;
  className?: string;
  priority?: boolean;
}) {
  if (src) {
    return (
      <div className={`relative overflow-hidden ${className}`} style={{ aspectRatio: ratio }}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`flex items-end bg-slot p-4 ${className}`}
      style={{ aspectRatio: ratio }}
      aria-hidden="true"
    >
      {nota && <span className="text-xs text-mute">{nota}</span>}
    </div>
  );
}
