import Image from "next/image";
import { site } from "@/lib/content";

// Supplied artwork from assets/Logos. Never retype, recolor or stretch it.
const files = {
  oxblood: "/brand/rolld-logo-on-oxblood.png", // cream letters, orange O
  cream: "/brand/rolld-logo-on-cream.png", // oxblood letters, orange O
} as const;

export function Logo({ ground, width, priority }: { ground: keyof typeof files; width: number; priority?: boolean }) {
  // Artwork is 2018 x 686.
  return (
    <Image src={files[ground]} alt={site.logoAlt} width={width} height={Math.round((width * 686) / 2018)} priority={priority} />
  );
}
