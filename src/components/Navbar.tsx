


function Navbar() {

    const items = [
        { label: "Home", href: "#home" },
        { label: "About", href: "#about" },
        { label: "Skills", href: "#skills" },
        { label: "Projects", href: "#projects" },
        { label: "Contact", href: "#contact" },
    ];
    return (
        <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur">
            <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
                <a href="#home" className="font-semibold tracking-tight">
                    Portfolio
                </a>

                <div className="hidden gap-6 text-sm text-zinc-600 sm:flex">
                    {items.map((i) => (
                        <a key={i.href} className="hover:text-black" href={i.href}>
                            {i.label}
                        </a>
                    ))}
                </div>
            </nav>
        </header>
    );
}

export default Navbar;