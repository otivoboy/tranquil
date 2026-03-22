import Link from "next/link";
import Image from "next/image";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3 group">
      <div className="w-12 h-12 relative transition-transform group-hover:scale-110">
        <Image
          src="/logo.png"
          alt="Tranquil Yoga Kenya Logo"
          fill
          className="rounded-xl object-cover"
        />
      </div>
      <div>
        <div className="font-bold text-lg tracking-wide text-foreground">
          Tranquil Yoga Kenya
        </div>
        <div className="text-xs text-muted-foreground tracking-wider">
          Mindful movement • Body & Breath
        </div>
      </div>
    </Link>
  );
}
