import { ArrowUpRight, Download, Menu, Moon, Sun } from "lucide-react"
import { motion, useScroll, useSpring } from "motion/react"
import { useTheme } from "next-themes"
import { useRef, useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { RESUME_URL, SKILLS_HUB_URL, nav } from "@/data/site"

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const dark = resolvedTheme !== "light"
  return (
    <>
      {/* Colours the browser bar on phones; React moves it into <head>. */}
      <meta name="theme-color" content={dark ? "#14181c" : "#f6f8f9"} />
      <Button
        variant="ghost"
        size="icon"
        aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
        onClick={() => setTheme(dark ? "light" : "dark")}
      >
        {dark ? <Sun /> : <Moon />}
      </Button>
    </>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const destination = useRef<string>(null)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30 })

  return (
    <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur-md">
      <div className="shell flex h-16 items-center gap-2">
        <a
          href="#main"
          className="mr-auto font-heading text-lg font-semibold tracking-tight"
        >
          Harshit Raja
        </a>
        <nav aria-label="Main" className="hidden items-center lg:flex">
          {nav.map((item) => (
            <Button key={item.href} variant="ghost" size="sm" asChild>
              <a href={item.href}>{item.label}</a>
            </Button>
          ))}
          <Button variant="ghost" size="sm" asChild>
            <a href={SKILLS_HUB_URL} target="_blank" rel="noopener noreferrer">
              Skills Hub <ArrowUpRight />
            </a>
          </Button>
        </nav>
        <ThemeToggle />
        <Button size="sm" className="hidden sm:inline-flex" asChild>
          <a href={RESUME_URL} download>
            <Download /> Résumé
          </a>
        </Button>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label="Open menu"
            >
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent
            onCloseAutoFocus={(e) => {
              // Returning focus to the menu button would cancel the scroll, so
              // go to the chosen section only once the sheet has closed.
              const hash = destination.current
              if (!hash) return
              e.preventDefault()
              destination.current = null
              requestAnimationFrame(() => {
                history.pushState(null, "", hash)
                document.querySelector(hash)?.scrollIntoView()
              })
            }}
          >
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
              <SheetDescription className="sr-only">
                Sections and résumé
              </SheetDescription>
            </SheetHeader>
            <nav aria-label="Mobile" className="flex flex-col px-4">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    destination.current = item.href
                    setOpen(false)
                  }}
                  className="border-b py-3.5 text-lg font-medium"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={SKILLS_HUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 border-b py-3.5 text-lg font-medium"
              >
                Skills Hub <ArrowUpRight className="size-4" />
              </a>
              <Button className="mt-6" size="lg" asChild>
                <a href={RESUME_URL} download>
                  <Download /> Download résumé
                </a>
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
      <motion.div
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-signal"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />
    </header>
  )
}
