import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import { ShieldCheck, Sparkles, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

/* Floating orb component */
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
        y: [0, -24, 0],
        opacity: [0.4, 0.7, 0.4],
        scale: [1, 1.08, 1],
      }}
      transition={{
        duration: 7,
        repeat: Number.POSITIVE_INFINITY,
        delay,
        ease: "easeInOut",
      }}
    />
  );
}

export default function LoginPage() {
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

  const handleLogin = async () => {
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
    <div className="relative min-h-screen bg-background flex items-center justify-center overflow-hidden bg-grid px-4">
      {/* Background orbs */}
      <FloatingOrb
        className="w-96 h-96 bg-primary/20 -top-24 -left-24"
        delay={0}
      />
      <FloatingOrb
        className="w-80 h-80 bg-accent/20 bottom-0 right-0"
        delay={2.5}
      />
      <FloatingOrb
        className="w-64 h-64 bg-primary/10 top-1/2 left-1/3"
        delay={4.5}
      />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Glow halo behind card */}
        <div className="absolute inset-0 -z-10 rounded-2xl bg-primary/10 blur-2xl scale-105" />

        <div className="rounded-2xl neon-border bg-card/80 backdrop-blur-xl p-8 sm:p-10 shadow-2xl">
          {/* Logo badge */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.4, type: "spring" }}
            className="flex justify-center mb-6"
          >
            <div className="flex items-center justify-center w-14 h-14 rounded-xl gradient-bg glow-blue">
              <ShieldCheck className="w-7 h-7 text-primary-foreground" />
            </div>
          </motion.div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.45 }}
            className="text-center mb-8"
          >
            <h1 className="font-display text-2xl sm:text-3xl font-bold mb-2">
              Welcome back to <span className="gradient-text">Restus</span>
            </h1>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Sign in securely with Internet Identity — no password required.
            </p>
          </motion.div>

          {/* Feature hints */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="grid grid-cols-3 gap-3 mb-8"
          >
            {[
              { icon: ShieldCheck, label: "Secure" },
              { icon: Zap, label: "Instant" },
              { icon: Sparkles, label: "Private" },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-1.5 p-3 rounded-lg bg-secondary/60 border border-border/50"
              >
                <Icon className="w-4 h-4 text-primary" />
                <span className="text-xs text-muted-foreground font-medium">
                  {label}
                </span>
              </div>
            ))}
          </motion.div>

          {/* II Button */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, duration: 0.4 }}
          >
            <motion.button
              data-ocid="login-ii-btn"
              onClick={handleLogin}
              disabled={isLoading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3.5 px-6 rounded-xl gradient-bg glow-blue font-display font-semibold text-primary-foreground text-sm transition-smooth disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2.5 shadow-lg"
            >
              {isLoading ? (
                <>
                  <span className="w-4 h-4 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" />
                  Connecting…
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  Sign In with Internet Identity
                </>
              )}
            </motion.button>
          </motion.div>

          {/* Error */}
          <AnimatePresence>
            {error && (
              <motion.div
                data-ocid="login-error"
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
            transition={{ delay: 0.5, duration: 0.4 }}
            className="mt-5 text-center text-xs text-muted-foreground"
          >
            Internet Identity is a cryptographic authentication system — secure,
            anonymous, and passwordless.
          </motion.p>

          {/* Divider + sign-up link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.4 }}
            className="mt-6 pt-5 border-t border-border/50 text-center text-sm text-muted-foreground"
          >
            Don&apos;t have an account?{" "}
            <a
              href="/signup"
              data-ocid="login-signup-link"
              className="text-primary font-medium hover:underline transition-colors"
            >
              Sign up
            </a>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
