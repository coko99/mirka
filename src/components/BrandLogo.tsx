import Image from "next/image";

const logos = {
  burgundy: "/brand/logo-burgundy.png",
  cream: "/brand/logo-cream.png",
  ink: "/brand/logo-ink.png",
} as const;

export function BrandLogo({
  className = "h-10 w-auto md:h-12",
  tone = "burgundy",
  priority = false,
}: {
  className?: string;
  tone?: keyof typeof logos;
  priority?: boolean;
}) {
  return (
    <Image
      src={logos[tone]}
      alt="Mirka"
      width={762}
      height={201}
      priority={priority}
      className={className}
    />
  );
}
