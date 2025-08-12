import Link from "next/link";

export default function Header({ locale }: { locale: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--border)] bg-[rgba(11,15,18,0.6)] backdrop-blur">
      <div className="container flex items-center justify-between h-16">
        <Link href={`/${locale}`} className="flex items-center gap-3 text-white no-underline">
          <div className="w-7 h-7 rounded-lg"
               style={{background:'conic-gradient(from 180deg, #0b0f12, #133a25, #3bd178, #9ef8c1, #133a25, #0b0f12)',
                       boxShadow:'inset 0 0 0 1px rgba(255,255,255,0.12), 0 8px 20px rgba(59,209,120,0.25)'}} />
          <span className="font-bold tracking-wide">SignalFix</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href={`/${locale}#how`} className="text-[color:var(--muted)] hover:text-white">How it works</Link>
          <Link href={`/${locale}/pricing`} className="text-[color:var(--muted)] hover:text-white">Pricing</Link>
          <Link href={`/${locale}/contact`} className="text-[color:var(--muted)] hover:text-white">Contact</Link>
          <Link href={`/en`} className="text-[color:var(--muted)] hover:text-white">EN</Link>
          <Link href={`/it`} className="text-[color:var(--muted)] hover:text-white">IT</Link>
          <Link href={`/de`} className="text-[color:var(--muted)] hover:text-white">DE</Link>
        </nav>
        <Link href={`/${locale}/mini-scan`} className="md:hidden btn btn-accent text-sm">Scan</Link>
      </div>
    </header>
  );
}
