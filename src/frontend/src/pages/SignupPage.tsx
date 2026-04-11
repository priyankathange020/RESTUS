import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import {
  CheckCircle2,
  FileText,
  Mail,
  ShieldCheck,
  Smartphone,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

/* Feature list items */
const features = [
  {
    icon: ShieldCheck,
    text: "Scan unlimited URLs, emails, and SMS",
    color: "text-primary",
  },
  {
    icon: FileText,
    text: "Get detailed AI-powered risk reports",
    color: "text-accent",
  },
  {
    icon: Zap,
    text: "Export reports as TXT instantly",
    color: "text-primary",
  },
  {
    icon: Mail,
    text: "Real-time phishing detection engine",
    color: "text-accent",
  },
  {
    icon: Smartphone,
    text: "Fully responsive — use on any device",
    color: "text-primary",
  },
  {
    icon: CheckCircle2,
    text: "No password to forget or lose",
    color: "text-accent",
  },
];

/* Floating orb */
function FloatingOrb({
  className,
  delay = 0,
}: {
  className: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl pointer-events-none ${className}`}
      animate={{
        y: [0, -20, 0],
        opacity: [0.35, 0.65, 0.35],
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration: 8,
        repeat: Number.POSITIVE_INFINITY,
        delay,
        ease: "easeInOut",
      }}
    />
  );
}

export default function SignupPage() {
  const { login, identity, isLoginSuccess } = useInternetIdentity();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /* Redirect once authenticated */
  useEffect(() => {
    if (identity && isLoginSuccess) {
      navigate({ to: "/dashboard" });
    }
  }, [identity, isLoginSuccess, navigate]);

  const handleSignup = async () => {
    setError(null);
    setIsLoading(true);
    try {
      await login();
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Authentication failed.";
      if (message !== "User closed the dialog") {
        setError("Could not connect to Internet Identity. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-background flex items-center justify-center overflow-hidden bg-grid px-4 py-12">
      {/* Background orbs */}
      <FloatingOrb
        className="w-96 h-96 bg-accent/20 -top-32 -right-24"
        delay={0}
      />
      <FloatingOrb
        className="w-80 h-80 bg-primary/20 bottom-0 -left-16"
        delay={3}
      />
      <FloatingOrb
        className="w-56 h-56 bg-accent/10 top-1/3 right-1/4"
        delay={5}
      />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-lg"
      >
        {/* Purple halo */}
        <div className="absolute inset-0 -z-10 rounded-2xl bg-accent/10 blur-2xl scale-105" />

        <div className="rounded-2xl neon-border-purple bg-card/80 backdrop-blur-xl p-8 sm:p-10 shadow-2xl">
          {/* Logo badge */}
          <motion.div
            initial={{ scale: 0.75, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.45, type: "spring" }}
            className="flex justify-center mb-6"
          >
            <div className="flex items-center justify-center w-14 h-14 rounded-xl gradient-bg glow-purple">
              <ShieldCheck className="w-7 h-7 text-primary-foreground" />
            </div>
          </motion.div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.45 }}
            className="text-center mb-6"
          >
            <h1 className="font-display text-2xl sm:text-3xl font-bold mb-2">
              Join <span className="gradient-text">Restus</span>
            </h1>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Create your account in seconds with Internet Identity — no email
              or password needed.
            </p>
          </motion.div>

          {/* Feature list */}
          <motion.ul
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.07, delayChildren: 0.28 },
              },
            }}
            className="space-y-2.5 mb-8"
            data-ocid="signup-features-list"
          >
            {features.map(({ icon: Icon, text, color }) => (
              <motion.li
                key={text}
                variants={{
                  hidden: { opacity: 0, x: -16 },
                  visible: {
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.35 },
                  },
                }}
                className="flex items-center gap-3 text-sm text-foreground/80"
              >
                <span
                  className={`flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-secondary/80 ${color}`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </span>
                {text}
              </motion.li>
            ))}
          </motion.ul>

          {/* II Button */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.4 }}
          >
            <motion.button
              data-ocid="signup-ii-btn"
              onClick={handleSignup}
              disabled={isLoading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3.5 px-6 rounded-xl gradient-bg glow-purple font-display font-semibold text-primary-foreground text-sm transition-smooth disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2.5 shadow-lg"
            >
              {isLoading ? (
                <>
                  <span className="w-4 h-4 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" />
                  Connecting…
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  Get Started with Internet Identity
                </>
              )}
            </motion.button>
          </motion.div>

          {/* Error */}
          <AnimatePresence>
            {error && (
              <motion.div
                data-ocid="signup-error"
                initial={{ opacity: 0, y: -6, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: -6, height: 0 }}
                transition={{ duration: 0.25 }}
                className="mt-4 px-4 py-3 rounded-lg bg-destructive/15 border border-destructive/40 text-destructive-foreground text-sm text-center"
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          {/* What is II */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.68, duration: 0.4 }}
            className="mt-5 text-center text-xs text-muted-foreground"
          >
            Internet Identity uses cryptographic keys — no email, no password,
            no data leaks.
          </motion.p>

          {/* Divider + login link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.72, duration: 0.4 }}
            className="mt-6 pt-5 border-t border-border/50 text-center text-sm text-muted-foreground"
          >
            Already have an account?{" "}
            <a
              href="/login"
              data-ocid="signup-login-link"
              className="text-primary font-medium hover:underline transition-colors"
            >
              Sign in
            </a>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
