import {portfolio} from "../data/portfolio.ts";

function Projects() {
    return (
        <section id="projects" className="py-20">
            <div className="mx-auto max-w-5xl px-6">
                <div className="flex items-end justify-between gap-4">
                    <h2 className="text-2xl font-semibold tracking-tight">Projects</h2>
                    <a className="text-sm text-zinc-600 hover:text-black" href="#contact">
                        Want a demo? →
                    </a>
                </div>

                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    {portfolio.projects.map((p) => (
                        <a
                            key={p.title}
                            href={p.href}
                            target={p.href?.startsWith("http") ? "_blank" : undefined}
                            rel="noreferrer"
                            className="group rounded-2xl border border-zinc-200 bg-white p-6 hover:shadow-sm"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <h3 className="text-lg font-medium">{p.title}</h3>
                                <span className="text-zinc-400 group-hover:text-black">↗</span>
                            </div>
                            <p className="mt-2 text-sm leading-relaxed text-zinc-700">{p.desc}</p>

                            <div className="mt-4 flex flex-wrap gap-2">
                                {p.tags.map((t) => (
                                    <span
                                        key={t}
                                        className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-700"
                                    >
                    {t}
                  </span>
                                ))}
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;