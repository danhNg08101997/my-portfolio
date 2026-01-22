
function Contact() {
    return (
        <section id="contact" className="py-20">
            <div className="mx-auto max-w-5xl px-6">
                <h2 className="text-2xl font-semibold tracking-tight">Contact</h2>
                <p className="mt-4 max-w-2xl text-zinc-700">
                    Put your email + 1–2 lines about what you’re open to (full-time, freelance, collaboration).
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                    <a
                        className="rounded-xl bg-black px-5 py-3 text-sm font-medium text-white hover:opacity-90"
                        href="mailto:you@example.com"
                    >
                        Email me
                    </a>
                    <a
                        className="rounded-xl border border-zinc-200 px-5 py-3 text-sm font-medium hover:bg-zinc-50"
                        href="#home"
                    >
                        Back to top
                    </a>
                </div>
            </div>
        </section>
    );
}

export default Contact;