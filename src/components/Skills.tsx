import {portfolio} from "../data/portfolio.ts";

function Skills() {
    return (
        <section id="skills" className="py-20">
            <div className="mx-auto max-w-5xl px-6">
                <h2 className="text-2xl font-semibold tracking-tight">Skills</h2>

                <div className="mt-6 flex flex-wrap gap-2">
                    {portfolio.skills.map((s) => (
                        <span
                            key={s}
                            className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-sm text-zinc-700"
                        >
              {s}
            </span>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Skills;