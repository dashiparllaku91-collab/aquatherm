import Image from "next/image";
import aquathermLogo from "../../src/app/Aquatherm.png";
import { cn } from "@/utils/cn";

const logo = {
  src: aquathermLogo,
  alt: "Aquatherm MJ",
};

export function BrandLogo({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={logo.src}
      alt={logo.alt}
      priority={priority}
      sizes="(min-width: 1024px) 180px, (min-width: 640px) 156px, 138px"
      className={cn("h-auto w-full object-contain", className)}
    />
  );
}
