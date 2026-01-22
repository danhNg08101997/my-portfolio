import {portfolio} from "../data/portfolio.ts";

function Hero() {
    return (
        <section id="home" className="min-h-[90vh] flex items-center">
            <div className="mx-auto max-w-5xl px-6 py-16">
                <p className="text-sm uppercase tracking-widest text-zinc-500">Portfolio</p>
                <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">
                    {portfolio.name}
                </h1>
                <p className="mt-3 text-lg text-zinc-600">{portfolio.role}</p>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-700">
                    {portfolio.tagline}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                    <a
                        href="#projects"
                        className="rounded-xl bg-black px-5 py-3 text-sm font-medium text-white hover:opacity-90"
                    >
                        View Projects
                    </a>
                    <a
                        href="#contact"
                        className="rounded-xl border border-zinc-200 px-5 py-3 text-sm font-medium hover:bg-zinc-50"
                    >
                        Contact
                    </a>
                </div>

                <div className="mt-8 flex gap-4 text-sm text-zinc-600">
                    {portfolio.social.map((s) => (
                        <a key={s.label} className="hover:text-black" href={s.href} target="_blank" rel="noreferrer">
                            {s.label}
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Hero;