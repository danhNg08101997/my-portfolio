import './App.css'
import Hero from "./components/Hero.tsx";
import Navbar from "./components/Navbar.tsx";
import About from "./components/About.tsx";
import Skills from "./components/Skills.tsx";
import Projects from "./components/Projects.tsx";
import Contact from "./components/Contact.tsx";

function App() {

  return (
      <div className="min-h-screen bg-zinc-50 text-zinc-900">
          <Navbar />
          <main>
              <Hero />
              <div className="border-t border-zinc-200" />
              <About />
              <div className="border-t border-zinc-200" />
              <Skills />
              <div className="border-t border-zinc-200" />
              <Projects />
              <div className="border-t border-zinc-200" />
              <Contact />
          </main>

          <footer className="py-10">
              <div className="mx-auto max-w-5xl px-6 text-sm text-zinc-500">
                  © {new Date().getFullYear()} • Built with React + TS + Tailwind
              </div>
          </footer>
      </div>
  )
}

export default App
