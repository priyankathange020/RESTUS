import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Eye,
  Globe,
  Lock,
  Mail,
  MessageSquare,
  Shield,
  Zap,
} from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

// ── Floating orb ─────────────────────────────────────────────────────────────
function FloatingOrb({
  className,
  delay = 0,
  duration = 8,
}: {
  className: string;
  delay?: number;
  duration?: number;
}) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl pointer-events-none ${className}`}
      animate={{
        y: [0, -30, 0],
        x: [0, 15, 0],
        scale: [1, 1.08, 1],
        opacity: [0.5, 0.75, 0.5],
      }}
      transition={{
        duration,
        delay,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      }}
    />
  );
}

// ── Scroll-triggered fade-in wrapper ─────────────────────────────────────────
function FadeIn({
  children,
  direction = "up",
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  direction?: "up" | "left" | "right" | "none";
  delay?: number;
  className?: string;
}) {
  const initial =
    direction === "up"
      ? { opacity: 0, y: 48 }
      : direction === "left"
        ? { opacity: 0, x: -48 }
        : direction === "right"
          ? { opacity: 0, x: 48 }
          : { opacity: 0 };

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
}

// ── Data ──────────────────────────────────────────────────────────────────────
const features = [
  {
    icon: Globe,
    title: "URL Scanner",
    description:
      "Analyze any link in real-time. Restus inspects domain age, suspicious keywords, and URL structure anomalies to flag malicious sites before you click.",
    colorKey: "blue" as const,
  },
  {
    icon: Mail,
    title: "Email Scanner",
    description:
      "Detect spoofing, urgency manipulation, and phishing attempts hidden in email content. Our NLP engine classifies threats with surgical precision.",
    colorKey: "purple" as const,
  },
  {
    icon: MessageSquare,
    title: "SMS Scanner",
    description:
      "Smishing attacks are on the rise. Paste any suspicious text and Restus will analyze threat language, fake sender cues, and embedded malicious links.",
    colorKey: "blue" as const,
  },
];

const colorMap = {
  blue: {
    icon: "text-primary",
    iconBg: "bg-primary/10",
    border: "border-primary/20",
    hoverBorder: "hover:border-primary/50",
  },
  purple: {
    icon: "text-accent",
    iconBg: "bg-accent/10",
    border: "border-accent/20",
    hoverBorder: "hover:border-accent/50",
  },
};

const steps = [
  {
    number: "01",
    title: "Scan",
    description:
      "Paste a URL, email content, or SMS text into the scanner. Restus accepts all three threat vectors with one unified interface.",
    icon: Eye,
  },
  {
    number: "02",
    title: "Analyze",
    description:
      "Our rule-based AI engine evaluates 20+ risk signals — domain reputation, linguistic patterns, urgency cues, and structural anomalies.",
    icon: Zap,
  },
  {
    number: "03",
    title: "Report",
    description:
      "Receive a detailed risk report with a score from 0–100, a clear verdict, human-readable explanation, and exportable results.",
    icon: BarChart3,
  },
];

const stats = [
  { value: "99.9%", label: "Detection Rate", icon: Shield },
  { value: "<50ms", label: "Response Time", icon: Zap },
  { value: "3", label: "Scan Types", icon: Lock },
];

const codeLines = [
  { key: "risk_score", value: "87", color: "text-destructive" },
  { key: "verdict", value: '"Phishing"', color: "text-destructive" },
  {
    key: "explanation",
    value: '"Urgent tone + suspicious domain"',
    color: "text-accent",
  },
  {
    key: "indicators",
    value: '["Fake domain", "Urgency"]',
    color: "text-primary",
  },
];

// ── Component ─────────────────────────────────────────────────────────────────
export default function LandingPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* ── Navigation ──────────────────────────────────────────────────── */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-xl border-b border-border/50"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        data-ocid="nav"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center glow-blue-sm group-hover:glow-blue transition-smooth">
              <Shield className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl text-foreground">
              Restus
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {[
              { label: "Features", href: "#features" },
              { label: "How It Works", href: "#how-it-works" },
              { label: "About", href: "#about" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector(item.href)
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors-smooth font-body"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-foreground"
                data-ocid="nav-login"
              >
                Login
              </Button>
            </Link>
            <Link to="/signup">
              <Button
                size="sm"
                className="gradient-bg text-primary-foreground font-semibold glow-blue-sm hover:glow-blue transition-smooth"
                data-ocid="nav-signup"
              >
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* ── Hero ────────────────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 bg-grid"
      >
        <FloatingOrb
          className="w-[500px] h-[500px] bg-primary/20 top-[-100px] left-[-150px]"
          delay={0}
          duration={10}
        />
        <FloatingOrb
          className="w-[400px] h-[400px] bg-accent/20 top-[10%] right-[-100px]"
          delay={2}
          duration={12}
        />
        <FloatingOrb
          className="w-[300px] h-[300px] bg-primary/15 bottom-[5%] left-[20%]"
          delay={4}
          duration={9}
        />
        <FloatingOrb
          className="w-[250px] h-[250px] bg-accent/15 bottom-[15%] right-[15%]"
          delay={1}
          duration={11}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/10 to-background pointer-events-none" />

        <motion.div
          className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto"
          style={{ opacity: heroOpacity, y: heroY }}
        >
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-semibold text-primary tracking-wider uppercase">
              AI-Powered Threat Detection
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] tracking-tight mb-6"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.3,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            <span className="text-foreground">Restus</span>
            <br />
            <span className="gradient-text">AI-Powered</span>
            <br />
            <span className="text-foreground">Phishing Detection</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            className="text-xl sm:text-2xl font-semibold text-accent mb-4 font-display"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            Smart AI Shield Against Phishing
          </motion.p>

          {/* Subtitle */}
          <motion.p
            className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-10 font-body leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            Scan URLs, Emails &amp; SMS instantly with AI. Protect yourself and
            your organization from sophisticated phishing attacks in real-time.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
          >
            <Link to="/signup">
              <Button
                size="lg"
                className="gradient-bg text-primary-foreground px-8 py-6 text-base font-semibold glow-blue hover:scale-105 transition-smooth group"
                data-ocid="hero-cta-signup"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/login">
              <Button
                size="lg"
                variant="outline"
                className="px-8 py-6 text-base font-semibold border-border/60 hover:border-primary/50 hover:bg-primary/5 transition-smooth"
                data-ocid="hero-cta-login"
              >
                Login to Dashboard
                <ChevronRight className="w-5 h-5 ml-1" />
              </Button>
            </Link>
          </motion.div>

          {/* Trust signals */}
          <motion.div
            className="mt-14 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.0 }}
          >
            {[
              "No credit card required",
              "Instant results",
              "Free to start",
            ].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                {item}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
        >
          <span className="text-xs text-muted-foreground">
            Scroll to explore
          </span>
          <motion.div
            className="w-5 h-8 rounded-full border border-border/50 flex items-start justify-center pt-1.5"
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          >
            <div className="w-1 h-2 rounded-full bg-primary" />
          </motion.div>
        </motion.div>
      </section>

      {/* ── Statistics ──────────────────────────────────────────────────── */}
      <section className="py-16 border-y border-border/30 bg-muted/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {stats.map((stat, i) => (
              <FadeIn key={stat.label} delay={i * 0.1} direction="up">
                <motion.div
                  className="flex flex-col items-center text-center gap-2 group"
                  whileHover={{ scale: 1.04 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-1 group-hover:bg-primary/20 transition-smooth">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <p className="font-display font-bold text-4xl gradient-text">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground font-body">
                    {stat.label}
                  </p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ────────────────────────────────────────────────────── */}
      <section id="features" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="text-center mb-16">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3">
                What We Detect
              </span>
              <h2 className="font-display font-bold text-4xl sm:text-5xl text-foreground mb-4">
                Three Threat Vectors.{" "}
                <span className="gradient-text">One Platform.</span>
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto font-body text-base">
                Whether it's a sketchy link, a manipulative email, or a smishing
                text — Restus has you covered.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {features.map((feature, i) => {
              const c = colorMap[feature.colorKey];
              return (
                <FadeIn key={feature.title} delay={i * 0.15} direction="up">
                  <motion.div
                    className={`group h-full rounded-2xl bg-card border ${c.border} ${c.hoverBorder} p-7 card-hover-glow cursor-default relative overflow-hidden`}
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 280, damping: 20 }}
                    data-ocid={`feature-card-${feature.title.toLowerCase().replace(/ /g, "-")}`}
                  >
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none gradient-glow-bg rounded-2xl" />
                    <div
                      className={`w-12 h-12 rounded-xl ${c.iconBg} flex items-center justify-center mb-5 relative`}
                    >
                      <feature.icon className={`w-6 h-6 ${c.icon}`} />
                    </div>
                    <h3 className="font-display font-semibold text-xl text-foreground mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground font-body leading-relaxed">
                      {feature.description}
                    </p>
                  </motion.div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── How It Works ────────────────────────────────────────────────── */}
      <section
        id="how-it-works"
        className="py-24 bg-muted/10 relative overflow-hidden"
      >
        <FloatingOrb
          className="w-[600px] h-[300px] bg-accent/8 top-0 right-0"
          delay={0}
          duration={14}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeIn direction="up">
            <div className="text-center mb-16">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-accent mb-3">
                Simple 3-Step Process
              </span>
              <h2 className="font-display font-bold text-4xl sm:text-5xl text-foreground mb-4">
                How <span className="gradient-text">Restus Works</span>
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto font-body text-base">
                From suspicious input to actionable report in seconds. No
                technical knowledge required.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-10 left-[16%] right-[16%] h-px bg-gradient-to-r from-primary/20 via-accent/40 to-primary/20" />
            {steps.map((step, i) => (
              <FadeIn key={step.number} delay={i * 0.2} direction="up">
                <motion.div
                  className="flex flex-col items-center text-center group"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="relative mb-6">
                    <motion.div
                      className="w-20 h-20 rounded-2xl gradient-bg flex items-center justify-center glow-blue-sm group-hover:glow-blue transition-smooth"
                      whileHover={{ rotate: [0, -4, 4, 0] }}
                      transition={{ duration: 0.4 }}
                    >
                      <step.icon className="w-8 h-8 text-primary-foreground" />
                    </motion.div>
                    <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-background border border-primary/40 flex items-center justify-center">
                      <span className="text-xs font-bold text-primary font-display">
                        {i + 1}
                      </span>
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-2xl text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── About ───────────────────────────────────────────────────────── */}
      <section id="about" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <FadeIn direction="left">
              <div>
                <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3">
                  About Restus
                </span>
                <h2 className="font-display font-bold text-4xl sm:text-5xl text-foreground mb-6 leading-tight">
                  Rule-Based AI for{" "}
                  <span className="gradient-text">Explainable</span> Detection
                </h2>
                <p className="text-muted-foreground font-body leading-relaxed mb-5">
                  Restus doesn't rely on opaque black-box ML models. Instead, we
                  use a transparent, auditable rule engine that evaluates each
                  input against 20+ threat indicators — from domain age and
                  typosquatting to linguistic urgency patterns and spoofed
                  sender cues.
                </p>
                <p className="text-muted-foreground font-body leading-relaxed mb-8">
                  This approach means every verdict comes with a full
                  explanation. You'll always know <em>why</em> something was
                  flagged — not just <em>that</em> it was.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Transparent engine", icon: Eye },
                    { label: "Explainable verdicts", icon: BarChart3 },
                    { label: "20+ risk signals", icon: Shield },
                    { label: "Instant analysis", icon: Zap },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-2.5 text-sm text-foreground font-body"
                    >
                      <item.icon className="w-4 h-4 text-primary flex-shrink-0" />
                      {item.label}
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="right">
              <div className="relative">
                <motion.div
                  className="rounded-2xl bg-card neon-border p-8 relative overflow-hidden"
                  whileHover={{ scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
                  <div className="relative z-10 space-y-4">
                    {/* Fake file tabs */}
                    <div className="flex items-center gap-2 mb-5">
                      <div className="w-3 h-3 rounded-full bg-destructive" />
                      <div className="w-3 h-3 rounded-full bg-accent" />
                      <div className="w-3 h-3 rounded-full bg-primary" />
                      <span className="ml-2 text-xs text-muted-foreground font-mono">
                        restus_report.json
                      </span>
                    </div>
                    {codeLines.map((line, i) => (
                      <motion.div
                        key={line.key}
                        className="flex gap-3 font-mono text-sm"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.15 }}
                      >
                        <span className="text-muted-foreground/40 select-none w-5 text-right">
                          {i + 1}
                        </span>
                        <span className="text-accent/70">"{line.key}"</span>
                        <span className="text-muted-foreground">:</span>
                        <span className={`${line.color} min-w-0 break-all`}>
                          {line.value}
                        </span>
                      </motion.div>
                    ))}
                    {/* Risk bar */}
                    <div className="pt-5 border-t border-border/30">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs text-muted-foreground font-body">
                          Risk Score
                        </span>
                        <span className="text-xs font-bold text-destructive font-display">
                          87 / 100
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-destructive"
                          initial={{ width: 0 }}
                          whileInView={{ width: "87%" }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 1.2,
                            delay: 0.8,
                            ease: "easeOut",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Floating alert badge */}
                <motion.div
                  className="absolute -top-4 -right-4 px-3 py-1.5 rounded-full bg-destructive/20 border border-destructive/40 text-xs font-semibold text-destructive"
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                >
                  ⚠ PHISHING DETECTED
                </motion.div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ──────────────────────────────────────────────────── */}
      <section className="py-24 bg-muted/10 relative overflow-hidden">
        <FloatingOrb
          className="w-[700px] h-[400px] bg-primary/10 -top-20 left-1/2 -translate-x-1/2"
          delay={0}
          duration={16}
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <FadeIn direction="up">
            <motion.div
              className="rounded-3xl bg-card neon-border p-12 sm:p-16"
              whileHover={{ scale: 1.005 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <h2 className="font-display font-bold text-4xl sm:text-5xl text-foreground mb-4">
                Ready to stay <span className="gradient-text">protected?</span>
              </h2>
              <p className="text-muted-foreground font-body text-lg mb-10 max-w-xl mx-auto">
                Join thousands of users who trust Restus to keep them safe from
                phishing attacks every day.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/signup">
                  <Button
                    size="lg"
                    className="gradient-bg text-primary-foreground px-10 py-6 text-base font-semibold glow-blue hover:scale-105 transition-smooth group"
                    data-ocid="cta-banner-signup"
                  >
                    Start Scanning Free
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="px-10 py-6 text-base font-semibold border-border/60 hover:border-accent/50 hover:bg-accent/5 transition-smooth"
                    data-ocid="cta-banner-contact"
                  >
                    Contact Us
                  </Button>
                </Link>
              </div>
            </motion.div>
          </FadeIn>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────────────── */}
      <footer className="bg-card border-t border-border/40 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg gradient-bg flex items-center justify-center">
                <Shield className="w-3.5 h-3.5 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-lg text-foreground">
                Restus
              </span>
              <span className="hidden sm:inline text-muted-foreground text-xs ml-1">
                — Smart AI Shield Against Phishing
              </span>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              <Link
                to="/contact"
                className="hover:text-foreground transition-colors-smooth"
              >
                Contact
              </Link>
              <Link
                to="/login"
                className="hover:text-foreground transition-colors-smooth"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="hover:text-foreground transition-colors-smooth"
              >
                Sign Up
              </Link>
            </div>

            <p className="text-xs text-muted-foreground text-center md:text-right">
              © {new Date().getFullYear()}. Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
