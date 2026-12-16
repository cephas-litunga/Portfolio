export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="mb-2 text-sm font-mono uppercase tracking-widest text-emerald-400">
        Contact
      </h2>
      <p className="mb-6 text-2xl font-semibold text-zinc-100">
        Let&apos;s talk
      </p>
      <p className="max-w-xl leading-relaxed text-zinc-400">
        Open to internships — especially backend and systems roles. The fastest
        way to reach me is email.
      </p>
      <div className="mt-6 flex flex-wrap gap-4 text-sm">
        <a
          href="mailto:cslitunga2@gmail.com"
          className="text-zinc-300 underline-offset-4 hover:text-emerald-400 hover:underline"
        >
          cslitunga2@gmail.com
        </a>
        <a
          href="https://github.com/cephas-litunga"
          target="_blank"
          rel="noopener noreferrer"
          className="text-zinc-300 underline-offset-4 hover:text-emerald-400 hover:underline"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/cephas-litunga-simbaya/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-zinc-300 underline-offset-4 hover:text-emerald-400 hover:underline"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}