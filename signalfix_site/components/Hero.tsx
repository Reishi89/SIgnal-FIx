import Link from "next/link";

export default function Hero({ locale }: { locale: string }) {
  return (
    <section className="py-20 md:py-24">
      <div className="container">
        <div className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[1.4px] text-[color:var(--muted)]">
          <span className="inline-block w-2 h-2 rounded-full" style={{background:'#3bd178', boxShadow:'0 0 18px #3bd178'}} />
          EAA / EN 301 549 • WCAG 2.1 / 2.2
        </div>
        <h1 className="mt-3 mb-2 font-extrabold"
            style={{fontFamily:'Plus Jakarta Sans, Inter, sans-serif', fontSize:'clamp(34px,6vw,56px)', lineHeight:1.08, letterSpacing:'-0.02em'}}>
          EAA compliance, with evidence your devs can ship today.
        </h1>
        <p className="text-[color:var(--muted)] max-w-3xl">
          Run a mini‑scan in seconds. Get an Accessibility Statement, a Conformance Report, and dev‑ready tickets with selectors, screenshots, and steps.
          English • Italian • German.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={`/${locale}/mini-scan`} className="btn btn-accent">Run mini‑scan</Link>
          <Link href={`/${locale}/pricing`} className="btn">See pricing</Link>
        </div>
      </div>
    </section>
  );
}
