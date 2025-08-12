export default function PricingBlocks({ locale }: { locale: string }) {
  const plans = [
    { name: "Starter", price: "€149/mo", items: ["1 domain", "Monthly scan", "Accessibility Statement (EN/IT/DE)"], cta: "Get Starter" },
    { name: "Growth", price: "€349/mo", items: ["Multi‑language", "Weekly scans + diffs", "Ticket sync (Jira/GitHub/Asana)"], cta: "Start Growth" },
    { name: "Plus", price: "€699/mo", items: ["Web + Mobile app", "CI checks", "Basic SLA"], cta: "Choose Plus" },
    { name: "Agency", price: "€999/mo", items: ["Up to 10 domains", "White‑label", "Portfolio dashboard"], cta: "Contact sales" },
  ];
  return (
    <section className="py-14">
      <div className="container">
        <h2 className="text-xl md:text-2xl font-semibold">Pricing</h2>
        <div className="grid gap-4 mt-6 md:grid-cols-4">
          {plans.map((p, i) => (
            <div key={i} className="glass card flex flex-col justify-between">
              <div>
                <div className="text-lg font-semibold">{p.name}</div>
                <div className="text-3xl font-bold bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] bg-clip-text text-transparent mt-1">{p.price}</div>
                <ul className="muted text-[14.5px] mt-3 space-y-1">
                  {p.items.map((it, j) => <li key={j}>• {it}</li>)}
                </ul>
              </div>
              <form method="POST" action="/api/checkout" className="mt-5">
                <input type="hidden" name="plan" value={p.name.toLowerCase()} />
                <button className="btn btn-accent w-full" type="submit">{p.cta}</button>
              </form>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
