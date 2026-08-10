import { Link } from 'react-router-dom'
import {
  ArrowRight,
  GitCompareArrows,
  ListTree,
  MousePointerClick,
  Network,
  SlidersHorizontal,
  SquareStack,
  Timer,
  Waypoints,
  Workflow,
} from 'lucide-react'
import Navbar from '../components/Navbar'
import HeroPreview from '../components/HeroPreview'
import FeatureCard from '../components/FeatureCard'
import { algorithms } from '../algorithms'

const features = [
  {
    icon: MousePointerClick,
    title: 'Step-by-Step Execution',
    description: 'Move forward and backward through every comparison, swap, and write at your own pace.',
    accent: 'accent' as const,
  },
  {
    icon: SquareStack,
    title: 'Interactive Visualizations',
    description: 'Arrays, stacks, trees, and graphs animate live as the underlying algorithm runs.',
    accent: 'amber' as const,
  },
  {
    icon: GitCompareArrows,
    title: 'Code Highlighting',
    description: 'The exact line executing at each step is highlighted in a real code editor.',
    accent: 'mint' as const,
  },
  {
    icon: Workflow,
    title: 'Data Structures',
    description: 'Beyond sorting: stacks, queues, linked lists, trees, and graphs, all visualized natively.',
    accent: 'accent' as const,
  },
  {
    icon: ListTree,
    title: 'Algorithm Explanations',
    description: 'Every step comes with a plain-language explanation of what just happened and why.',
    accent: 'amber' as const,
  },
  {
    icon: Timer,
    title: 'Complexity Analysis',
    description: 'Best, average, and worst-case time complexity plus space complexity for every algorithm.',
    accent: 'mint' as const,
  },
]

const categories = [
  { label: 'Sorting', icon: SlidersHorizontal, count: algorithms.filter((a) => a.category === 'sorting').length, desc: 'Bubble, Selection, Insertion, Merge, Quick' },
  { label: 'Searching', icon: MousePointerClick, count: algorithms.filter((a) => a.category === 'searching').length, desc: 'Linear and Binary Search' },
  { label: 'Linked Lists', icon: Waypoints, count: 1, desc: 'Singly linked list operations' },
  { label: 'Stacks & Queues', icon: SquareStack, count: 2, desc: 'LIFO and FIFO structures' },
  { label: 'Trees', icon: ListTree, count: 1, desc: 'Binary Search Tree insertion' },
  { label: 'Graphs', icon: Network, count: algorithms.filter((a) => a.category === 'graph').length, desc: 'BFS, DFS, Dijkstra' },
  { label: 'Dynamic Programming', icon: GitCompareArrows, count: 0, desc: 'Coming soon', soon: true },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-base-900">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-base-700/60">
        <div className="pointer-events-none absolute inset-0 bg-grid bg-[length:44px_44px] opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
        <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 px-4 py-20 sm:px-6 md:grid-cols-2 md:py-28">
          <div className="animate-rise">
            <span className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-base-600 bg-base-800/80 px-3 py-1 font-mono text-[11px] text-base-300">
              14 algorithms · zero setup
            </span>
            <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-base-100 sm:text-5xl">
              Visualize code.
              <br />
              Understand <span className="text-accent">algorithms.</span>
            </h1>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-base-300">
              Step through algorithms and data structures with interactive visualizations. Watch every comparison, swap, and traversal happen in real time.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/visualizer"
                className="focus-ring flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-[14px] font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5"
              >
                Start Visualizing <ArrowRight size={16} />
              </Link>
              <Link
                to="/visualizer"
                className="focus-ring flex items-center gap-2 rounded-lg border border-base-600 px-5 py-2.5 text-[14px] font-medium text-base-200 transition-colors hover:border-base-500 hover:text-base-100"
              >
                Explore Algorithms
              </Link>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <HeroPreview />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6">
        <div className="mb-10 max-w-lg">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-accent-soft">Built for understanding</p>
          <h2 className="font-display text-2xl font-semibold text-base-100 sm:text-3xl">
            Everything you need to actually get it
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="border-t border-base-700/60 bg-base-850/40">
        <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6">
          <div className="mb-10 max-w-lg">
            <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-amber">Pick a starting point</p>
            <h2 className="font-display text-2xl font-semibold text-base-100 sm:text-3xl">Algorithm categories</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <Link
                key={cat.label}
                to={cat.soon ? '#' : '/visualizer'}
                aria-disabled={cat.soon}
                className={`focus-ring group flex items-start gap-4 rounded-xl border border-base-700 bg-base-850/60 p-5 transition-all ${
                  cat.soon ? 'cursor-default opacity-60' : 'hover:-translate-y-1 hover:border-accent/40'
                }`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-base-600 bg-base-800 text-base-200 group-hover:border-accent/40 group-hover:text-accent-soft">
                  <cat.icon size={18} />
                </div>
                <div>
                  <div className="mb-1 flex items-center gap-2">
                    <h3 className="font-display text-[14.5px] font-semibold text-base-100">{cat.label}</h3>
                    {cat.soon && (
                      <span className="rounded bg-base-700 px-1.5 py-0.5 font-mono text-[10px] text-base-400">soon</span>
                    )}
                  </div>
                  <p className="text-[12.5px] text-base-300">{cat.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-base-700/60 px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-3 text-[12px] text-base-400 sm:flex-row">
          <span>algoviz — visualize code, understand algorithms.</span>
          <span className="font-mono">Built with React, Vite &amp; TypeScript</span>
        </div>
      </footer>
    </div>
  )
}
