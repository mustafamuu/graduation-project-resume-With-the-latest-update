import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCVStore } from "@/lib/store";
import { matchJobs } from "@/lib/ai-mock";
import { Linkedin, MapPin, Briefcase, Send, CheckCircle2, Search, Filter } from "lucide-react";

export const Route = createFileRoute("/jobs")({
  head: () => ({
    meta: [
      { title: "Job Matching — Resume" },
      { name: "description", content: "AI-ranked job matches based on your CV." },
    ]
  }),
  component: Jobs,
});

function Jobs() {
  const cv = useCVStore((s) => s.cv);
  const [connected, setConnected] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [query, setQuery] = useState("");
  const [minScore, setMinScore] = useState(0);
  const [applied, setApplied] = useState<Set<string>>(new Set());

  const jobs = useMemo(() => matchJobs(cv.skills, cv.targetRole), [cv.skills, cv.targetRole]);
  const filtered = jobs.filter((j) =>
    j.matchScore >= minScore &&
    (!query || (j.role + j.company + j.location).toLowerCase().includes(query.toLowerCase()))
  );

  const apply = (id: string) => setApplied((prev) => new Set(prev).add(id));

  return (
    <div className="mx-auto w-[min(1200px,94%)] py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-primary">Job matching</div>
          <h1 className="mt-1 text-4xl md:text-5xl">Roles ranked for you.</h1>
          <p className="mt-2 max-w-xl text-muted-foreground">
            We analyzed your CV and matched it against open roles at top companies.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!connected ? (
            <motion.button
              key="connect"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => {
                setConnecting(true);
                setTimeout(() => { setConnecting(false); setConnected(true); }, 1100);
              }}
              disabled={connecting}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0A66C2] px-4 py-2.5 text-sm font-medium text-white hover:opacity-90 disabled:opacity-60"
            >
              <Linkedin className="h-4 w-4" />
              {connecting ? "Connecting..." : "Connect LinkedIn"}
            </motion.button>
          ) : (
            <motion.div
              key="connected"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="inline-flex items-center gap-2 rounded-xl border border-primary/40 bg-primary/15 px-4 py-2.5 text-sm text-primary"
            >
              <CheckCircle2 className="h-4 w-4" /> LinkedIn connected
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Filters */}
      <div className="glass mb-6 grid gap-3 rounded-2xl p-4 md:grid-cols-[1fr_220px_auto]">
        <label className="flex items-center gap-2 rounded-lg border border-border bg-input/60 px-3">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="Search role, company, location"
            className="w-full bg-transparent py-2 text-sm outline-none placeholder:text-muted-foreground"
          />
        </label>
        <label className="flex items-center gap-3 rounded-lg border border-border bg-input/60 px-3 py-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">Min match</span>
          <input type="range" min={0} max={100} value={minScore} onChange={(e) => setMinScore(Number(e.target.value))} className="flex-1 accent-[var(--color-primary)]" />
          <span className="w-8 text-right text-xs">{minScore}%</span>
        </label>
        <Link to="/skills" className="rounded-lg border border-border bg-surface px-3 py-2 text-center text-sm hover:bg-secondary">
          Improve match
        </Link>
      </div>

      {cv.skills.length === 0 && (
        <div className="glass mb-6 rounded-2xl p-5 text-sm text-muted-foreground">
          You haven't added skills yet — matching will be generic. <Link to="/builder" className="text-primary underline-offset-4 hover:underline">Build your CV</Link>.
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((j, i) => {
          const isApplied = applied.has(j.id);
          const toneClass = j.matchScore >= 80 ? "text-primary" : j.matchScore >= 50 ? "text-accent" : "text-muted-foreground";
          return (
            <motion.div
              key={j.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="glass group flex flex-col rounded-2xl p-5 transition-colors hover:border-primary/40"
            >
              <div className="flex items-start gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-secondary font-display text-lg">{j.logo}</div>
                <div className="flex-1">
                  <div className="text-base font-medium">{j.role}</div>
                  <div className="text-sm text-muted-foreground">{j.company}</div>
                  <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> {j.location}</span>
                    <span className="inline-flex items-center gap-1"><Briefcase className="h-3 w-3" /> {j.type}</span>
                    <span>{j.salary}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`font-display text-2xl ${toneClass}`}>{j.matchScore}%</div>
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">match</div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {j.tags.map((t) => {
                  const have = j.matchedSkills.includes(t);
                  return (
                    <span key={t} className={`rounded-md px-2 py-0.5 text-[11px] ${have ? "border border-primary/40 bg-primary/15 text-primary" : "border border-border bg-secondary text-muted-foreground"
                      }`}>{t}</span>
                  );
                })}
              </div>

              {j.missingSkills.length > 0 && (
                <div className="mt-3 text-xs text-muted-foreground">
                  Boost match by learning: <span className="text-foreground">{j.missingSkills.slice(0, 3).join(", ")}</span>
                </div>
              )}

              <div className="mt-auto flex items-center justify-between pt-4">
                <Link to="/skills" className="text-xs text-muted-foreground hover:text-foreground">View skill gaps →</Link>
                <button
                  onClick={() => apply(j.id)}
                  disabled={isApplied}
                  className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${isApplied
                      ? "border border-primary/40 bg-primary/15 text-primary"
                      : "bg-primary text-primary-foreground hover:opacity-90"
                    }`}
                >
                  {isApplied ? <><CheckCircle2 className="h-4 w-4" /> Applied</> : <><Send className="h-4 w-4" /> 1-Click Apply</>}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="glass rounded-2xl p-10 text-center text-muted-foreground">
          No matches above {minScore}%. Lower the filter or add more skills.
        </div>
      )}
    </div>
  );
}
