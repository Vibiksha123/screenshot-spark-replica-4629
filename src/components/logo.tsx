import { Link } from "@tanstack/react-router";

export function LogoMark({ className = "size-10" }: { className?: string }) {
  return <img src="/favicon.svg" alt="" width={64} height={64} className={className} />;
}

export function Logo() {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2">
      <LogoMark />
      <span className="font-display text-xl font-bold tracking-wide text-foreground sm:text-2xl">
        ABI BAKES
      </span>
    </Link>
  );
}
