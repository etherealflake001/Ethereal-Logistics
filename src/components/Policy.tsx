export default function Policy({ title, sections }: { title: string; sections: [string, string][] }) {
  return (
    <article className="mx-auto max-w-2xl">
      <h1 className="text-4xl font-bold">{title}</h1>
      <p className="mt-2 text-sm text-dim">Last updated 27 December 2026</p>
      {sections.map(([h, text]) => (
        <section key={h} className="mt-8">
          <h2 className="text-xl font-bold">{h}</h2>
          <p className="mt-2">{text}</p>
        </section>
      ))}
    </article>
  );
}
