import { About } from "@/components/site/about"
import { Contact, Footer } from "@/components/site/contact"
import { Experience } from "@/components/site/experience"
import { Header } from "@/components/site/header"
import { Hero } from "@/components/site/hero"
import { Skills } from "@/components/site/skills"
import { Work } from "@/components/site/work"

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Work />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
