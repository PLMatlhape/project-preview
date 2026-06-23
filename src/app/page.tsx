const projects = [
  {
    title: 'Mobile Case Study',
    category: 'iOS / React Native',
    summary: 'A product story focused on polished visuals, motion, and clear outcomes.',
  },
  {
    title: 'Web Experience',
    category: 'Next.js / UI',
    summary: 'A fast-loading landing page with a clean content hierarchy and premium feel.',
  },
  {
    title: 'Design System',
    category: 'Components / Tokens',
    summary: 'Reusable UI building blocks that keep the portfolio consistent and scalable.',
  },
];

const highlights = ['Next.js 14', 'Tailwind CSS', 'Framer Motion', 'Embla Carousel'];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-16 px-6 py-10 md:px-10 lg:px-12">
      <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur md:p-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-6">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-sky-300/80">
              Portfolio preview
            </p>
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold tracking-tight text-white md:text-6xl">
                Your name, presented like a product.
              </h1>
              <p className="max-w-xl text-base leading-7 text-slate-300 md:text-lg">
                This starter is built for a focused employer-facing portfolio: fast to load,
                simple to deploy, and easy to extend with motion, project detail views, and an
                iPhone-style screenshot carousel.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-slate-950/50 px-4 py-2 text-sm text-slate-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute inset-0 -z-10 rounded-[2.25rem] bg-gradient-to-br from-sky-500/20 via-fuchsia-500/10 to-transparent blur-2xl" />
            <div className="rounded-[2.25rem] border border-white/10 bg-slate-950/70 p-4 shadow-[0_20px_80px_rgba(2,6,23,0.7)]">
              <div className="mx-auto h-1.5 w-24 rounded-full bg-white/20" />
              <div className="mt-4 overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-slate-900 to-slate-950 p-5">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Project detail</span>
                  <span>Swipe preview</span>
                </div>
                <div className="mt-5 space-y-4">
                  <div className="h-52 rounded-[1.5rem] bg-[linear-gradient(135deg,_rgba(56,189,248,0.35),_rgba(139,92,246,0.28))] p-4">
                    <div className="grid h-full grid-cols-3 gap-3">
                      <div className="col-span-2 rounded-2xl bg-white/15" />
                      <div className="rounded-2xl bg-white/10" />
                      <div className="rounded-2xl bg-white/10" />
                      <div className="col-span-2 rounded-2xl bg-white/15" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-4 w-2/3 rounded-full bg-white/10" />
                    <div className="h-4 w-1/2 rounded-full bg-white/10" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.title}
            className="group rounded-3xl border border-white/10 bg-white/5 p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-sky-400/30 hover:bg-white/[0.07]"
          >
            <p className="text-sm text-sky-300/80">{project.category}</p>
            <h2 className="mt-3 text-xl font-semibold text-white">{project.title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">{project.summary}</p>
            <div className="mt-6 h-px w-full bg-gradient-to-r from-white/0 via-white/15 to-white/0" />
            <p className="mt-4 text-sm text-slate-400">Click through for a motion-rich case study.</p>
          </article>
        ))}
      </section>
    </main>
  );
}
