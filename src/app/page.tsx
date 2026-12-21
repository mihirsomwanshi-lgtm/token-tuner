
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  CircleDollarSign,
  Zap,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "Smart model recommendations",
    description:
      "Find cheaper AI models that meet your workload's quality requirements.",
  },
  {
    icon: BarChart3,
    title: "Transparent cost analysis",
    description:
      "Understand your current spending and see exactly where savings come from.",
  },
  {
    icon: Zap,
    title: "Practical optimizations",
    description:
      "Explore caching, batch processing, routing, and committed capacity.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080d19] text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          <span className="text-teal-400">Token</span>Tuner
        </Link>

     <div className="flex items-center gap-3">
  <Link
    href="/optimizer"
    className="rounded-lg border border-teal-400 px-5 py-2.5 font-semibold text-teal-300 transition hover:bg-teal-400/10"
  >
    Prompt Optimizer
  </Link>

  <Link
    href="/analyzer"
    className="rounded-lg bg-teal-400 px-5 py-2.5 font-semibold text-slate-950 transition hover:bg-teal-300"
  >
    Open analyzer
  </Link>
</div>
      </nav>

      <section className="mx-auto max-w-7xl px-6 pb-24 pt-20 text-center">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-4 py-2 text-sm text-teal-300">
          <Zap size={16} />
          Make every AI token count
        </div>

        <h1 className="mx-auto max-w-4xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
          Stop overpaying for
          <span className="block text-teal-400">AI intelligence.</span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-400">
          Discover smarter ways to reduce your LLM costs. Compare models,
          optimize workloads, and uncover potential savings without
          compromising quality.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/analyzer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-400 px-7 py-4 font-semibold text-slate-950 transition hover:bg-teal-300"
          >
            Analyze my AI costs
            <ArrowRight size={18} />
          </Link>

          <a
            href="#features"
            className="rounded-xl border border-slate-700 px-7 py-4 font-semibold text-slate-200 transition hover:bg-slate-800"
          >
            Explore features
          </a>
        </div>

        <div className="mx-auto mt-20 grid max-w-4xl grid-cols-1 gap-4 text-left sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <CircleDollarSign className="mb-4 text-teal-400" size={28} />
            <p className="text-2xl font-bold">Cost clarity</p>
            <p className="mt-2 text-sm text-slate-400">
              Understand what your AI actually costs.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <BrainCircuit className="mb-4 text-teal-400" size={28} />
            <p className="text-2xl font-bold">Better choices</p>
            <p className="mt-2 text-sm text-slate-400">
              Compare models against your needs.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <ShieldCheck className="mb-4 text-teal-400" size={28} />
            <p className="text-2xl font-bold">Quality first</p>
            <p className="mt-2 text-sm text-slate-400">
              Optimize without blindly sacrificing quality.
            </p>
          </div>
        </div>
      </section>

      <section id="features" className="border-t border-slate-800 bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-center text-3xl font-bold">
            Everything you need to optimize AI costs
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-800 bg-[#080d19] p-7"
                >
                  <Icon className="mb-5 text-teal-400" size={30} />
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="mt-3 leading-7 text-slate-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800 px-6 py-8 text-center text-sm text-slate-500">
        TokenTuner · Smarter AI spending starts here.
      </footer>
    </main>
  );
}
