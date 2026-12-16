import Image from "@/app/node_modules/next/image";

export default function Hero() {
  return (
    <section className="mx-auto flex max-w-5xl flex-col gap-8 px-6 pt-20 pb-10 md:flex-row md:items-start md:justify-between">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl">
          Cephas Litunga
        </h1>
        <p className="mt-3 font-mono text-sm text-emerald-400">
          3rd-year Computer Science student · backend &amp; systems
        </p>
        <p className="mt-1 text-sm text-zinc-500">
          Zambia · open to internships
        </p>

        <p className="mt-6 leading-relaxed text-zinc-400">
          I build backend systems and tools that solve real problems — most
          recently an inventory system deployed and used by a real client.
          Currently a third-year CS student, looking for an internship where I
          can ship and learn.
        </p>

        <div className="mt-6 flex flex-wrap gap-4 text-sm">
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
          <a
            href="mailto:cslitunga2@gmail.com"
            className="text-zinc-300 underline-offset-4 hover:text-emerald-400 hover:underline"
          >
            Email
          </a>
        </div>
      </div>

      {/* Headshot — small, corner, non-clickable */}
      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border border-zinc-800 bg-zinc-900">
        <Image
          src="/headshot.jpg"
          alt="Cephas Litunga"
          fill
          className="object-cover"
        />
      </div>
    </section>
  );
}