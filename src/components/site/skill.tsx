import {
  ArrowLeftRight,
  Globe,
  Layers,
  AppWindow,
  AudioLines,
  Box,
  Braces,
  Building2,
  Database,
  FileSearch,
  FileText,
  Languages,
  Mic,
  Mountain,
  Network,
  Radio,
  Search,
  Server,
  Volume2,
  type LucideIcon,
} from "lucide-react"
import {
  siAngular,
  siAutodesk,
  siCplusplus,
  siDart,
  siDocker,
  siExpress,
  siFastapi,
  siFfmpeg,
  siFirebase,
  siFlutter,
  siGitlab,
  siGooglegemini,
  siGraphql,
  siJavascript,
  siKotlin,
  siLangchain,
  siMongodb,
  siNodedotjs,
  siOllama,
  siPostgresql,
  siPython,
  siQdrant,
  siReact,
  siTailwindcss,
  siTensorflow,
  siThreedotjs,
  siTypescript,
  siVite,
} from "simple-icons"

interface Mark {
  path: string
  size: number
}
const mark = (icon: { path: string }): Mark => ({ path: icon.path, size: 24 })

// Not in simple-icons; shapes from Devicon (MIT).
const csharp: Mark = {
  size: 128,
  path: "M117.5 33.5l.3-.2c-.6-1.1-1.5-2.1-2.4-2.6L67.1 2.9c-.8-.5-1.9-.7-3.1-.7-1.2 0-2.3.3-3.1.7l-48 27.9c-1.7 1-2.9 3.5-2.9 5.4v55.7c0 1.1.2 2.3.9 3.4l-.2.1c.5.8 1.2 1.5 1.9 1.9l48.2 27.9c.8.5 1.9.7 3.1.7 1.2 0 2.3-.3 3.1-.7l48-27.9c1.7-1 2.9-3.5 2.9-5.4V36.1c.1-.8 0-1.7-.4-2.6zm-53.5 70c-21.8 0-39.5-17.7-39.5-39.5S42.2 24.5 64 24.5c14.7 0 27.5 8.1 34.3 20l-13 7.5C81.1 44.5 73.1 39.5 64 39.5c-13.5 0-24.5 11-24.5 24.5s11 24.5 24.5 24.5c9.1 0 17.1-5 21.3-12.4l12.9 7.6c-6.8 11.8-19.6 19.8-34.2 19.8zM115 62h-3.2l-.9 4h4.1v5h-5l-1.2 6h-4.9l1.2-6h-3.8l-1.2 6h-4.8l1.2-6H94v-5h3.5l.9-4H94v-5h5.3l1.2-6h4.9l-1.2 6h3.8l1.2-6h4.8l-1.2 6h2.2v5zm-12.7 4h3.8l.9-4h-3.8z",
}
const vscode: Mark = {
  size: 128,
  path: "M90.767 127.126a7.968 7.968 0 0 0 6.35-.244l26.353-12.681a8 8 0 0 0 4.53-7.209V21.009a8 8 0 0 0-4.53-7.21L97.117 1.12a7.97 7.97 0 0 0-9.093 1.548l-50.45 46.026L15.6 32.013a5.328 5.328 0 0 0-6.807.302l-7.048 6.411a5.335 5.335 0 0 0-.006 7.888L20.796 64 1.74 81.387a5.336 5.336 0 0 0 .006 7.887l7.048 6.411a5.327 5.327 0 0 0 6.807.303l21.974-16.68 50.45 46.025a7.96 7.96 0 0 0 2.743 1.793Zm5.252-92.183L57.74 64l38.28 29.058V34.943Z",
}

const brands: Record<string, Mark> = {
  "C#": csharp,
  "C# / .NET": csharp,
  "VS Code Extensions": vscode,
  TypeScript: mark(siTypescript),
  JavaScript: mark(siJavascript),
  Python: mark(siPython),
  "C++": mark(siCplusplus),
  GraphQL: mark(siGraphql),
  Dart: mark(siDart),
  Kotlin: mark(siKotlin),
  "Node.js": mark(siNodedotjs),
  Express: mark(siExpress),
  FastAPI: mark(siFastapi),
  React: mark(siReact),
  "React 19": mark(siReact),
  "React Native": mark(siReact),
  Angular: mark(siAngular),
  Vite: mark(siVite),
  "Tailwind CSS": mark(siTailwindcss),
  "Autodesk APS": mark(siAutodesk),
  "Autodesk APS (Forge)": mark(siAutodesk),
  "ACC / BIM 360": mark(siAutodesk),
  "Data Exchange GraphQL": mark(siGraphql),
  "Three.js": mark(siThreedotjs),
  LangChain: mark(siLangchain),
  Gemini: mark(siGooglegemini),
  Ollama: mark(siOllama),
  TensorFlow: mark(siTensorflow),
  PostgreSQL: mark(siPostgresql),
  MongoDB: mark(siMongodb),
  Qdrant: mark(siQdrant),
  Docker: mark(siDocker),
  "GitLab CI/CD": mark(siGitlab),
  Firebase: mark(siFirebase),
  Flutter: mark(siFlutter),
  FFmpeg: mark(siFfmpeg),
}

// Concepts, and tools whose logo is missing or unreadable at this size.
const symbols: Record<string, LucideIcon> = {
  ".NET 8/9": Layers,
  "ASP.NET Core": Globe,
  WebSockets: ArrowLeftRight,
  MySQL: Database,
  SQL: Database,
  "SQL Server": Server,
  REST: Braces,
  SSE: Radio,
  ZeroMQ: Network,
  "PDF.js": FileText,
  IFC: Building2,
  "web-ifc": Box,
  LandXML: Mountain,
  RAG: FileSearch,
  "Hybrid search": Search,
  Whisper: Mic,
  TTS: AudioLines,
  WPF: AppWindow,
  NAudio: Volume2,
  "English (fluent)": Languages,
  "German (B1, in progress)": Languages,
}

/** A skill name with its icon. The icon is decorative; the name carries the meaning. */
export function Skill({ name }: { name: string }) {
  const brand = brands[name]
  const Symbol = symbols[name]
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      {brand ? (
        <svg
          viewBox={`0 0 ${brand.size} ${brand.size}`}
          fill="currentColor"
          className="size-[1.1em] shrink-0 text-muted-foreground"
          aria-hidden="true"
        >
          <path d={brand.path} fillRule="evenodd" />
        </svg>
      ) : (
        Symbol && (
          <Symbol
            className="size-[1.1em] shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
        )
      )}
      {name}
    </span>
  )
}
