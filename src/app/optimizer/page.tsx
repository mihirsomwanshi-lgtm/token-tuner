
"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Zap, Copy, Check } from "lucide-react";
import { supabase } from "@/lib/supabase";

type OptimizationResult = {
  success: boolean;
  optimizedPrompt: string;
  originalTokens: number;
  optimizedTokens: number;
  savedTokens: number;
  savingsPercent: number;
};

export default function PromptOptimizer() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState<OptimizationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleOptimize() {
    if (!prompt.trim()) {
      setError("Please enter a prompt first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const { data, error } = await supabase.functions.invoke(
        "token-tuner",
        {
          body: { prompt },
        }
      );

      if (error) throw error;
      if (!data?.success) {
        throw new Error(data?.error || "Optimization failed.");
      }

      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleCopy() {
    if (!result) return;

    try {
      await navigator.clipboard.writeText(result.optimizedPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Could not copy the prompt. Please copy it manually.");
    }
  }

  return (
    <main className="min-h-screen bg-[#080d19] px-6 py-10 text-white">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-slate-400 hover:text-teal-400"
        >
          <ArrowLeft size={18} />
          Back to home
        </Link>

        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-4 py-2 text-sm text-teal-300">
            <Zap size={16} />
            Prompt Optimizer
          </div>

          <h1 className="text-4xl font-bold md:text-5xl">
            Make every <span className="text-teal-400">token count.</span>
          </h1>

          <p className="mt-4 text-slate-400">
            Clean up repeated words and formatting to reduce unnecessary tokens.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
          <label className="mb-3 block font-semibold">
            Enter your prompt
          </label>

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Paste your AI prompt here..."
            rows={8}
            className="w-full rounded-xl border border-slate-700 bg-[#080d19] p-4 text-white outline-none placeholder:text-slate-600 focus:border-teal-400"
          />

          <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <span className="text-sm text-slate-500">
              {prompt.length} characters
            </span>

            <button
              onClick={handleOptimize}
              disabled={loading || !prompt.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-teal-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Zap size={18} />
              {loading ? "Optimizing..." : "Optimize prompt"}
            </button>
          </div>

          {error && (
            <p className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
              {error}
            </p>
          )}
        </div>

        {result && (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["Original", result.originalTokens],
                ["Optimized", result.optimizedTokens],
                ["Saved", result.savedTokens],
                ["Savings", `${result.savingsPercent}%`],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-xl border border-slate-800 bg-slate-900/70 p-4"
                >
                  <p className="text-sm text-slate-400">{label}</p>
                  <p className="mt-2 text-2xl font-bold text-teal-400">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-semibold">Optimized prompt</h2>

                <button
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm hover:border-teal-400"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? "Copied!" : "Copy prompt"}
                </button>
              </div>

              <div className="whitespace-pre-wrap rounded-xl bg-[#080d19] p-4 leading-7 text-slate-300">
                {result.optimizedPrompt}
              </div>

              <p className="mt-4 text-xs text-slate-500">
                Token counts are approximate estimates based on characters
                divided by four. This version uses rule-based text cleanup,
                not AI generation.
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
