import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Sparkles,
  Target,
  Briefcase,
  Youtube,
  Linkedin,
  Zap,
  ShieldCheck,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Landing,
});

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function Landing() {
  return (
    <div>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-50" />

        {/* خفيف جدًا (Glow بسيط بدون لاغ) */}
        <motion.div
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl"
        />

        <div className="relative mx-auto w-[min(1200px,94%)] pt-20 pb-24 md:pt-28 md:pb-32">
          <motion.div
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.08 } } }}
            className="mx-auto max-w-3xl text-center"
          >
            <motion.div
              variants={fadeUp}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur"
            >
              <Sparkles className="h-3 w-3 text-primary" />
              AI-powered career toolkit · v1.0
            </motion.div>

            {/* NAME FIX */}
            <motion.h1
              variants={fadeUp}
              className="text-balance text-5xl leading-[1.05] md:text-7xl"
            >
              Build Your <span className="text-gradient italic">Career</span>
              <br className="hidden md:block" />
              <span className="font-display italic text-primary">Resume System</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mx-auto mt-6 max-w-2xl text-balance text-lg text-muted-foreground"
            >
              Build a clean, ATS-friendly CV in minutes. Get AI skill-gap analysis, curated learning
              paths, and job matches tuned to who you actually are.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap items-center justify-center gap-3"
            >
              <Link
                to="/builder"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-medium text-primary-foreground glow-primary hover:opacity-90"
              >
                Start building free
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/skills"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface/60 px-5 py-3 font-medium backdrop-blur hover:bg-secondary"
              >
                Try AI skill gap
              </Link>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs text-muted-foreground"
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> ATS-tested templates
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> Free forever
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> No credit card
              </span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="relative mx-auto w-[min(1200px,94%)] py-20">
        <div className="grid items-center gap-10 md:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-xs uppercase tracking-widest text-primary">About me</div>

            <h2 className="mt-3 text-4xl md:text-5xl">
              A career toolkit, <span className="italic text-gradient">not just a builder.</span>
            </h2>

            <p className="mt-5 text-muted-foreground">
              Resume is a free AI career system that helps you build, optimize, and upgrade your CV.
            </p>

            <ul className="mt-6 space-y-3 text-sm">
              {[
                "ATS optimized CV builder",
                "AI skill gap analysis",
                "Job matching system",
                "Career guidance tools",
              ].map((t) => (
                <li key={t} className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {t}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { k: "40+", v: "Career roles" },
              { k: "120+", v: "Skills tracked" },
              { k: "5", v: "Themes" },
              { k: "100%", v: "ATS ready" },
            ].map((s) => (
              <div key={s.k} className="glass rounded-2xl p-6 text-center">
                <div className="font-display text-5xl text-gradient">{s.k}</div>
                <div className="mt-2 text-sm text-muted-foreground">{s.v}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FEATURES (خفيف بدون تغييرات كبيرة) */}
      <section className="relative mx-auto w-[min(1200px,94%)] py-24">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: FileText, title: "ATS Builder", text: "Clean resume format." },
            { icon: Target, title: "AI Gap", text: "Find missing skills." },
            { icon: Zap, title: "Fast", text: "Instant preview." },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-border bg-surface/60 p-6"
            >
              <f.icon className="mb-3 h-5 w-5 text-primary" />
              <div className="text-xl font-bold">{f.title}</div>
              <p className="text-sm text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}