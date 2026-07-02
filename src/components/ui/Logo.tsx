import { cn } from "@/utils/cn";

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <img
      src="/images/logo/logo-kitevento.png"
      alt="KITEVENTO"
      className={cn("h-8 w-auto max-w-[170px] object-contain lg:h-11 lg:max-w-[220px]", className)}
    />
  );
}
