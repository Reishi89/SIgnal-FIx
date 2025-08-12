import Link from "next/link";
export default function Footer({ locale }: { locale: string }) {
  return (
    <footer className="border-t" style={{borderColor:"var(--border)"}}>
      <div className="container h-16 flex items-center justify-between text-sm" style={{color:"var(--muted)"}}>
        <span>© 2025 SignalFix</span>
        <div className="flex gap-4">
          <Link href={`/${locale}/privacy`}>Privacy</Link>
          <Link href={`/${locale}/terms`}>Terms</Link>
          <Link href={`/${locale}/pricing`}>Pricing</Link>
        </div>
      </div>
    </footer>
  );
}
