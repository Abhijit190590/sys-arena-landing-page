import Image from "next/image";
import Link from "next/link";

// Logo mark cut from the official SYS-Arena logo artwork (public/brand/logo-full.webp).
export function Logo() {
  return (
    <Link href="/" aria-label="SYS-Arena home" className="inline-flex items-center gap-2.5 rounded-lg font-heading text-lg font-bold">
      <Image src="/logo-mark.png" alt="" width={29} height={32} priority />
      <span aria-hidden="true">
        SYS<span className="text-cyan">-</span>ARENA
      </span>
    </Link>
  );
}
