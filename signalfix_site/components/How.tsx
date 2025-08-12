export default function How() {
  const cards = [
    { t: "Deterministic checks", d: "Headless crawl + axe/Lighthouse. Keyboard paths, focus order, contrast math." },
    { t: "EAA‑mapped docs", d: "Accessibility Statement + Conformance Report for procurement." },
    { t: "Dev‑ready tickets", d: "Selectors, steps, code hints. Push to Jira, GitHub, Asana." },
    { t: "Stay compliant", d: "Weekly/monthly re‑scans, diffs, CI gate to block regressions." },
  ];
  return (
    <section className="py-12">
      <div className="container grid gap-4 md:grid-cols-4">
        {cards.map((c,i)=>(
          <div key={i} className="glass card">
            <h3 className="text-[15.5px] font-semibold">{c.t}</h3>
            <p className="muted text-[14.5px] mt-1">{c.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
