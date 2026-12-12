import Image from "next/image";

interface BrandMarkProps {
  /** "light" renders the wordmark for dark backgrounds (default), "dark" for light backgrounds. */
  tone?: "light" | "dark";
}

/**
 * Kenji's KD monogram (transparent PNG, trimmed) beside his name.
 * To update the logo, replace `public/images/kd-logo.png`.
 */
export default function BrandMark({ tone = "light" }: BrandMarkProps) {
  const wordColor = tone === "light" ? "#FFFFFF" : "#141518";

  return (
    <span className="brand" aria-label="Kenji Decena — home">
      <Image
        className="brand-mark"
        src="/images/kd-logo.png"
        alt=""
        width={480}
        height={269}
        priority
      />
      <span className="brand-word" style={{ color: wordColor }}>
        Kenji Decena
      </span>
    </span>
  );
}
