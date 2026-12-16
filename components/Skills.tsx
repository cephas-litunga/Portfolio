const skillGroups = [
  { label: "Backend", items: ["Python", "Django", "C++", "SQL/SQLite"] },
  { label: "Systems / Desktop", items: ["C", "GTK", "Linux"] },
  { label: "Web", items: ["HTML", "CSS", "React & Next.js (learning)"] },
  { label: "Tools", items: ["Git", "PythonAnywhere"] },
];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="mb-2 text-sm font-mono uppercase tracking-widest text-emerald-400">
        Skills
      </h2>
      <p className="mb-10 text-2xl font-semibold text-zinc-100">
        What I work with
      </p>

      <div className="grid gap-8 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.label}>
            <h3 className="mb-3 text-sm font-medium text-zinc-300">
              {group.label}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-zinc-800 px-3 py-1 text-xs font-mono text-zinc-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}