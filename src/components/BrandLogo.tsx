import Image from "next/image";
import Link from "next/link";

type Props = {
  href?: string;
  /** Larger logo for headers */
  size?: "default" | "lg";
};

export function BrandLogo({ href = "/", size = "default" }: Props) {
  const h = size === "lg" ? 48 : 40;
  return (
    <Link
      href={href}
      className="flex justify-center outline-none ring-brand-500 focus-visible:ring-2 focus-visible:ring-offset-2"
      aria-label="Home"
    >
      <Image
        src="/logo.png"
        alt=""
        width={h}
        height={h}
        className={`w-auto object-contain ${size === "lg" ? "h-12" : "h-10"}`}
        priority
      />
    </Link>
  );
}
