
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, Trash2, Calculator, Sparkles } from "lucide-react";
import { MODEL_PRICING } from "@/lib/model-pricing";
import { calculateMonthlyCost } from "@/lib/cost-engine";
import { optimizeWorkload } from "@/lib/optimizer";
type Workload = {
  id: number;
  name: string;
  provider: string;
  model: string;
  requests: string;
  inputTokens: string;
  outputTokens: string;
  task: string;
  quality: string;
  cacheShare: string;
batchShare: string;
};

const newWorkload = (id: number): Workload => ({
  id,
  name: "",
  provider: "OpenAI",
 model: "openai-gpt-5.4-mini",
  requests: "10000",
  inputTokens: "1000",
  outputTokens: "500",
  task: "Chat",
  quality: "Good enough",
  cacheShare: "0",
batchShare: "0",
});

export default function AnalyzerPage() {
  const [workloads, setWorkloads] = useState<Workload[]>([
    newWorkload(1),
  ]);
 
 const [results, setResults] = useState<
  {
    name: string;
    model?: string;
    cost?: number;
    error?: string;
    optimization?: ReturnType<typeof optimizeWorkload>;
  }[]
>([]);
const [workloadsLoaded, setWorkloadsLoaded] = useState(false);
const [saving, setSaving] = useState(false);
const [shareLink, setShareLink] = useState("");
const [email, setEmail] = useState("");
const [sendingEmail, setSendingEmail] = useState(false);
  const [aiDescription, setAiDescription] = useState("");
const [aiLoading, setAiLoading] = useState(false);
const [aiMessage, setAiMessage] = useState("");
  async function generateAIWorkload() {
  if (aiDescription.trim().length < 10) {
    setAiMessage("Please describe your workload in at least 10 characters.");
    return;
  }

  setAiLoading(true);
  setAiMessage("");

  try {
    const response = await fetch("/api/intake", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ description: aiDescription }),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "AI intake failed.");
    }

    const item = data.workload;
    const selectedModel = MODEL_PRICING.find(
      (model) =>
        model.provider === item.provider &&
        model.model.toLowerCase() === item.model.toLowerCase()
    );

    const fallbackModel = MODEL_PRICING.find(
      (model) => model.provider === item.provider
    );

    const model = selectedModel || fallbackModel;

    if (!model) {
      throw new Error("Could not match the AI-selected model.");
    }

    setWorkloads((current) => [
      ...current,
      {
        id: Math.max(0, ...current.map((w) => w.id)) + 1,
        name: item.name,
        provider: item.provider,
        model: model.id,
        requests: String(item.monthlyRequests),
        inputTokens: String(item.averageInputTokens),
        outputTokens: String(item.averageOutputTokens),
        task: item.task,
        quality: item.quality,
        cacheShare: String(item.repeatedInputShare),
        batchShare: String(item.batchEligibleShare),
      },
    ]);

    setAiMessage("Workload extracted! Please review the fields below.");
    setAiDescription("");
  } catch (error) {
    setAiMessage(
      error instanceof Error ? error.message : "Something went wrong."
    );
  } finally {
    setAiLoading(false);
  }
}
async function saveReport() {
  if (results.length === 0) {
    alert("Please calculate your costs first.");
    return;
  }

  setSaving(true);

  try {
    const response = await fetch("/api/reports", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        workload: workloads,
        report: results,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Could not save report.");
    }

    const appUrl =
  process.env.NEXT_PUBLIC_APP_URL || window.location.origin;

setShareLink(
  `${appUrl}/report/${data.shareId}`
);
  } catch (error) {
    alert(error instanceof Error ? error.message : "Something went wrong.");
  } finally {
    setSaving(false);
  }
}
async function sendReportEmail() {
  if (!email || !shareLink) {
    alert("Please enter your email and save your report first.");
    return;
  }

  setSendingEmail(true);

  try {
    const response = await fetch("/api/send-email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        shareLink,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Could not send email.");
    }

    alert("Your report has been sent by email!");
  } catch (error) {
    alert(
      error instanceof Error ? error.message : "Email sending failed."
    );
  } finally {
    setSendingEmail(false);
  }
}
// Load saved workloads when the page opens
// Load saved workloads when the page opens
useEffect(() => {
  let cancelled = false;

  const loadWorkloads = async () => {
    try {
      const savedWorkloads = localStorage.getItem(
        "token-tuner-workloads"
      );

      if (savedWorkloads) {
        const parsedWorkloads: Workload[] =
          JSON.parse(savedWorkloads);

        if (Array.isArray(parsedWorkloads) && !cancelled) {
          setWorkloads(parsedWorkloads);
        }
      }
    } catch (error) {
      console.error("Could not load saved workloads:", error);
    } finally {
      if (!cancelled) {
        setWorkloadsLoaded(true);
      }
    }
  };

  void loadWorkloads();

  return () => {
    cancelled = true;
  };
}, []);

// Save workloads whenever they change
useEffect(() => {
  if (!workloadsLoaded) return;

  localStorage.setItem(
    "token-tuner-workloads",
    JSON.stringify(workloads)
  );
}, [workloads, workloadsLoaded]);

function calculateCosts() {
  const calculatedResults = workloads.map((workload) => {
    try {
      const selectedModel = MODEL_PRICING.find(
        (model) => model.id === workload.model
      );

      if (!selectedModel) {
        throw new Error("Please select a valid model.");
      }

      const cost = calculateMonthlyCost({
        monthlyRequests: Number(workload.requests),
        averageInputTokens: Number(workload.inputTokens),
        averageOutputTokens: Number(workload.outputTokens),
        pricing: {
          inputPerMillionUsd: selectedModel.inputPerMillionUsd,
          outputPerMillionUsd: selectedModel.outputPerMillionUsd,
        },
      });

      const optimization = optimizeWorkload({
        monthlyRequests: Number(workload.requests),
        averageInputTokens: Number(workload.inputTokens),
        averageOutputTokens: Number(workload.outputTokens),
        currentModelId: workload.model,
        cacheShare: Number(workload.cacheShare),
        batchShare: Number(workload.batchShare),
        task: workload.task,
quality: workload.quality,
      });

      return {
        name: workload.name || selectedModel.model,
        model: selectedModel.model,
        cost,
        optimization,
      };
    } catch (error) {
      return {
        name: workload.name || "Unnamed workload",
        error:
          error instanceof Error
            ? error.message
            : "Unable to calculate workload.",
      };
    }
  });

  setResults(calculatedResults);
}
   

    
 function updateWorkload(
  id: number,
  field: keyof Workload,
  value: string
) {
  setWorkloads((current) =>
    current.map((item) => {
      if (item.id !== id) return item;

      const updated = { ...item, [field]: value };

      if (field === "provider") {
        const firstModel = MODEL_PRICING.find(
          (model) => model.provider === value
        );

        updated.model = firstModel ? firstModel.id : "";
      }

      return updated;
    })
  );
}

  function addWorkload() {
    setWorkloads((current) => [
      ...current,
      newWorkload(Math.max(...current.map((item) => item.id)) + 1),
    ]);
  }

  function removeWorkload(id: number) {
    setWorkloads((current) =>
      current.length > 1
        ? current.filter((item) => item.id !== id)
        : current
    );
  }

  return (
    <main className="min-h-screen bg-[#080d19] px-5 py-8 text-white">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-teal-400"
        >
          <ArrowLeft size={16} /> Back to home
        </Link>

        <div className="mb-10">
          <div className="mb-3 flex items-center gap-2 text-teal-400">
            <Calculator size={20} />
            <span className="text-sm font-semibold">COST ANALYZER</span>
          </div>
          <h1 className="text-4xl font-bold">Analyze your AI workloads</h1>
          <p className="mt-3 text-slate-400">
            Tell us how you use AI. We will help you understand and optimize
            your monthly LLM spending.
          </p>
        </div>

        <section className="mb-7 rounded-2xl border border-teal-400/30 bg-slate-900/60 p-6">
  <div className="mb-4 flex items-center gap-2 text-teal-300">
    <Sparkles size={18} />
    <h2 className="text-lg font-semibold">AI workload intake</h2>
  </div>

  <p className="mb-4 text-sm text-slate-400">
    Describe your AI workload in plain English. We&apos;ll extract editable estimates for the cost analyzer.
  </p>

  <textarea
    
<label
  htmlFor="ai-description"
  className="mb-2 block text-sm text-slate-300"
>
  Describe your AI workload
</label>

<textarea
  id="ai-description"
  value={aiDescription}
  onChange={(e) => setAiDescription(e.target.value)}
  placeholder="Example: I run a customer support chatbot handling 10,000 requests per month..."
  rows={4}
  maxLength={2000}
  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-teal-400"
/>


<textarea
  id="ai-description"
  value={aiDescription}
  onChange={(e) => setAiDescription(e.target.value)}
  placeholder="Example: I run a customer support chatbot handling 10,000 requests per month..."
  rows={4}
  maxLength={2000}
  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-teal-400"
/>
  />

  <div className="mt-3 flex items-center justify-between gap-3">
  <span className="text-xs text-slate-300">
  {aiDescription.length}/2000 characters
</span>

    <button
      type="button"
      onClick={generateAIWorkload}
      disabled={aiLoading}
      className="rounded-lg bg-teal-500 px-5 py-2.5 text-sm font-semibold text-slate-950 disabled:opacity-50"
    >
      <Sparkles size={16} className="mr-2 inline" />
      {aiLoading ? "Analyzing..." : "Extract workload"}
    </button>
  </div>

  {aiMessage && (
    <p className="mt-3 text-sm text-teal-300">{aiMessage}</p>
  )}
</section>
        
        <div className="space-y-7">

          {workloads.map((workload, index) => (
            <section
              key={workload.id}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-lg font-semibold">
                  Workload {index + 1}
                </h2>
                <button
                  onClick={() => removeWorkload(workload.id)}
                  className="rounded-lg p-2 text-slate-400 hover:bg-red-500/10 hover:text-red-400"
                  aria-label="Remove workload"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
               <div className="sm:col-span-2">
  <label
    htmlFor={`workload-name-${workload.id}`}
    className="mb-2 block text-sm text-slate-300"
  >
    Workload name
  </label>

  <input
    id={`workload-name-${workload.id}`}
    value={workload.name}
    onChange={(e) =>
      updateWorkload(workload.id, "name", e.target.value)
    }
    placeholder="e.g. Customer support chatbot"
    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-teal-400"
  />
</div>

                <div>
                  <label
  htmlFor={`provider-${workload.id}`}
  className="mb-2 block text-sm text-slate-300"
>
  AI provider
</label>
                  <select
                    id={`provider-${workload.id}`}
                    value={workload.provider}
                    onChange={(e) =>
                      updateWorkload(workload.id, "provider", e.target.value)
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-teal-400"
                  >
                    {["OpenAI", "Anthropic", "Google Gemini", "Mistral", "DeepSeek", "Groq", "Together AI"].map((provider) => (
                      <option key={provider}>{provider}</option>
                    ))}
                  </select>
                </div>

                
<div>
<label
  htmlFor={`model-${workload.id}`}
  className="mb-2 block text-sm text-slate-300"
>
  Model
</label>

  <select
    id={`model-${workload.id}`}
    value={workload.model}
    onChange={(e) =>
      updateWorkload(workload.id, "model", e.target.value)
    }
    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-teal-400"
  >
    {MODEL_PRICING
      .filter((item) => item.provider === workload.provider)
      .map((item) => (
        <option key={item.id} value={item.id}>
          {item.model}
        </option>
      ))}
  </select>
</div>
                {[
                  ["Monthly requests", "requests"],
                  ["Average input tokens per request", "inputTokens"],
                  ["Average output tokens per request", "outputTokens"],
                ].map(([label, field]) => (
                  
                 <div key={field}>
    <label
      htmlFor={`${field}-${workload.id}`}
      className="mb-2 block text-sm text-slate-300"
    >
      {label}
    </label>

    <input
      id={`${field}-${workload.id}`}
      type="number"
      min="0"
      value={workload[field as keyof Workload]}
      onChange={(e) =>
        updateWorkload(
          workload.id,
          field as keyof Workload,
          e.target.value
        )
      }
      className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-teal-400"
    />
  </div>
))}
                <div>
                  <label
                    
  htmlFor={`task-${workload.id}`}
  className="mb-2 block text-sm text-slate-300"
>
  Task type
</label>
                  <select
                    id={`task-${workload.id}`}
                    value={workload.task}
                    onChange={(e) =>
                      updateWorkload(workload.id, "task", e.target.value)
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-teal-400"
                  >
                    {["Chat", "Classification / extraction", "Summarisation", "Code generation", "RAG / Q&A", "Agentic / multi-step"].map((task) => (
                      <option key={task}>{task}</option>
                    ))}
                  </select>
                </div>

                <div>
                 <label
  htmlFor={`quality-${workload.id}`}
  className="mb-2 block text-sm text-slate-300"
>
  Quality requirement
</label>
                  <select
                    id={`quality-${workload.id}`}
                    value={workload.quality}
                    onChange={(e) =>
                      updateWorkload(workload.id, "quality", e.target.value)
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-teal-400"
                  >
                    {["Must stay frontier", "Good enough", "Cheapest that works"].map((quality) => (
                      <option key={quality}>{quality}</option>
                    ))}
                  </select>
                </div>

<div>
 <label
  htmlFor={`cache-${workload.id}`}
  className="mb-2 block text-sm text-slate-300"
>
  Repeated input tokens (%)
</label>
  <input
    id={`cache-${workload.id}`}
    type="number"
    min="0"
    max="100"
    value={workload.cacheShare}
    onChange={(e) =>
      updateWorkload(workload.id, "cacheShare", e.target.value)
    }
    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-teal-400"
  />
</div>

<div>
 <label
  htmlFor={`batch-${workload.id}`}
  className="mb-2 block text-sm text-slate-300"
>
  Requests eligible for 24-hour batch (%)
</label>
  <input
    id={`batch-${workload.id}`}
    type="number"
    min="0"
    max="100"
    value={workload.batchShare}
    onChange={(e) =>
      updateWorkload(workload.id, "batchShare", e.target.value)
    }
    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-teal-400"
  />
</div>

              </div>
            </section>
          ))}
        </div>
        
<button
  onClick={calculateCosts}
  className="mt-8 w-full rounded-xl bg-teal-400 px-6 py-4 font-bold text-slate-950 hover:bg-teal-300"
>
  Calculate my monthly costs
</button>
<button
  onClick={saveReport}
  disabled={saving || results.length === 0}
  className="mt-4 w-full rounded-xl bg-blue-500 px-6 py-4 font-bold text-white hover:bg-blue-400 disabled:opacity-50"
>
  {saving ? "Saving..." : "Save my report"}
</button>

{shareLink && (
  <div className="mt-4 rounded-xl bg-slate-800 p-4">
    <p className="mb-2 text-white">Your report link:</p>
    <a
      href={shareLink}
      className="break-all text-teal-300 underline"
      target="_blank"
      rel="noreferrer"
    >
      {shareLink}
    </a>
    <div className="mt-6">
<label
  htmlFor="report-email"
  className="mb-2 block text-white"
>
  Email my report
</label>

  <input
    id="report-email"
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    placeholder="Enter your email address"
    className="w-full rounded-xl border border-slate-600 bg-slate-900 p-3 text-white"
  />

  <button
    onClick={sendReportEmail}
    disabled={sendingEmail || !email}
    className="mt-3 w-full rounded-xl bg-teal-500 px-6 py-3 font-bold text-slate-950 hover:bg-teal-400 disabled:opacity-50"
  >
    {sendingEmail ? "Sending..." : "Email me my report"}
  </button>
</div>
  </div>
  
)}
{results.length > 0 && (
  <section className="mt-10 rounded-2xl border border-teal-400/30 bg-slate-900 p-6">
    <h2 className="mb-6 text-2xl font-bold text-white">
      Your monthly cost breakdown
    </h2>

    <div className="space-y-4">
      {results.map((result, index) => (
        <div
          key={index}
          className="rounded-xl border border-slate-700 bg-slate-950 p-5"
        >
          <h3 className="font-semibold text-white">
            {result.name}
          </h3>

          {"error" in result && result.error ? (
            <p className="mt-2 text-red-400">{result.error}</p>
          ) : (
            <>
              <p>Current model: {result.model}</p>

<p className="mt-2 text-xl font-bold text-white">
  ${(result.cost ?? 0).toFixed(2)} / month
</p>


{result.optimization && (
  <div className="mt-5 rounded-xl border border-teal-400/30 bg-slate-900 p-4">
    <h4 className="font-semibold text-teal-400">
      Optimization breakdown
    </h4>

    <div className="mt-3 space-y-2 text-sm">
      <div className="flex justify-between gap-4 text-slate-300">
        <span>Current model</span>
        <span>{result.optimization.currentModel}</span>
      </div>

      <div className="flex justify-between gap-4 text-slate-300">
        <span>Recommended model</span>
        <span>{result.optimization.recommendedModel}</span>
      </div>

      <div className="flex justify-between gap-4 text-slate-300">
        <span>Current monthly cost</span>
        <span>${result.optimization.currentMonthlyCost.toFixed(2)}</span>
      </div>

      <div className="flex justify-between gap-4 text-green-400">
        <span>Model-switch savings</span>
        <span>${result.optimization.modelSwitchSavings.toFixed(2)}</span>
      </div>

      <div className="flex justify-between gap-4 text-green-400">
        <span>Prompt caching savings</span>
        <span>${result.optimization.cachingSavings.toFixed(2)}</span>
      </div>

      <div className="flex justify-between gap-4 text-green-400">
        <span>Batch processing savings</span>
        <span>${result.optimization.batchSavings.toFixed(2)}</span>
      </div>
      
    </div>
    {result.optimization.topAlternatives.length > 0 && (
  <div className="mt-5 border-t border-slate-700 pt-4">
    <h3 className="text-sm font-semibold text-white">
      Top 3 cheaper model alternatives
    </h3>

    <div className="mt-3 space-y-3">
      {result.optimization.topAlternatives.map((alternative) => (
        <div
          key={`${alternative.provider}-${alternative.model}`}
          className="rounded-lg border border-slate-700 p-3"
        >
          <div className="flex justify-between gap-3 text-sm">
            <span className="font-medium text-white">
              {alternative.model}
            </span>
            <span className="text-slate-400">
              {alternative.provider}
            </span>
          </div>

          <div className="mt-2 flex justify-between text-sm">
            <span className="text-slate-400">Monthly cost</span>
            <span className="text-white">
              ${alternative.monthlyCost.toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Monthly savings</span>
            <span className="text-green-400">
              ${alternative.monthlySavings.toFixed(2)}
            </span>
          </div>
        </div>
      ))}
    </div>

    <p className="mt-2 text-xs text-slate-500">
      Estimates use listed model prices. Quality equivalence is not verified.
    </p>
  </div>
)}

    <div className="mt-4 border-t border-slate-700 pt-4">
      <p className="text-sm text-slate-400">
        Estimated optimized monthly cost
      </p>

      <p className="mt-1 text-3xl font-bold text-teal-400">
        ${result.optimization.optimizedMonthlyCost.toFixed(2)}
      </p>

      <p className="mt-3 text-green-400">
        Estimated monthly savings: $
        {result.optimization.monthlySavings.toFixed(2)}
      </p>

      <p className="text-green-400">
        Estimated annual savings: $
        {result.optimization.annualSavings.toFixed(2)}
      </p>
      <div className="mt-4 rounded-lg border border-teal-400/30 bg-teal-400/5 p-4">
  <h3 className="text-sm font-semibold text-teal-300">
    Meterline committed capacity offer
  </h3>
  <p className="mt-2 text-sm text-slate-300">
    Eligible teams may receive a 20% discount on committed capacity
    through Meterline, subject to eligibility and offer terms.
  </p>
  <p className="mt-2 text-xs text-slate-500">
    Illustrative offer only. This potential discount is not included
    in the cost or savings estimates above.
  </p>
</div>
      
    
    </div>

    <p className="mt-4 text-sm text-slate-400">
      {result.optimization.message}
    </p>

    <p className="mt-2 rounded-lg bg-amber-400/10 p-3 text-xs text-amber-200">
      Assumptions: caching and batch discounts currently use
      prototype estimates of 50% each. Actual provider pricing,
      eligibility, and workload compatibility may differ.
      Model quality equivalence has not been verified.
    </p>
  </div>
)}

            </>
          )}
        </div>
      ))}
    </div>

    <div className="mt-6 border-t border-slate-700 pt-5">
      <p className="text-sm text-slate-400">Total estimated monthly cost</p>

      <p className="mt-2 text-4xl font-bold text-teal-400">
        $
        {results.reduce(
          (total, result) => total + (result.cost ?? 0),
          0
        ).toFixed(2)}
      </p>
    </div>
  </section>
)}
        <button
          onClick={addWorkload}
          className="mt-6 inline-flex items-center gap-2 rounded-lg border border-teal-400/40 px-5 py-3 font-medium text-teal-300 hover:bg-teal-400/10"
        >
          <Plus size={18} /> Add another workload
        </button>

        <div className="mt-10 rounded-xl border border-teal-400/20 bg-teal-400/5 p-5 text-sm text-slate-300">
        Your workload calculations and optimization estimates are available
locally in this browser. Saving and sharing reports will be added next.
        </div>
      </div>
    </main>
  );
}
