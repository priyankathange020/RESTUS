import { t as useInternetIdentity, w as useNavigate, j as reactExports, o as jsxRuntimeExports, q as motion, A as AnimatePresence } from "./index-CuOJWkYC.js";
import { S as ShieldCheck } from "./shield-check-DWzP3-ZF.js";
import { Z as Zap } from "./zap-BDhnLt5g.js";
import { S as Sparkles } from "./sparkles-Dij_3HTu.js";
function FloatingOrb({
  className,
  delay = 0
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className: `absolute rounded-full blur-3xl pointer-events-none ${className}`,
      animate: {
        y: [0, -24, 0],
        opacity: [0.4, 0.7, 0.4],
        scale: [1, 1.08, 1]
      },
      transition: {
        duration: 7,
        repeat: Number.POSITIVE_INFINITY,
        delay,
        ease: "easeInOut"
      }
    }
  );
}
function LoginPage() {
  const { login, identity, isLoginSuccess } = useInternetIdentity();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (identity && isLoginSuccess) {
      navigate({ to: "/dashboard" });
    }
  }, [identity, isLoginSuccess, navigate]);
  const handleLogin = async () => {
    setError(null);
    setIsLoading(true);
    try {
      await login();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Authentication failed.";
      if (message !== "User closed the dialog") {
        setError("Could not connect to Internet Identity. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-screen bg-background flex items-center justify-center overflow-hidden bg-grid px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      FloatingOrb,
      {
        className: "w-96 h-96 bg-primary/20 -top-24 -left-24",
        delay: 0
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      FloatingOrb,
      {
        className: "w-80 h-80 bg-accent/20 bottom-0 right-0",
        delay: 2.5
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      FloatingOrb,
      {
        className: "w-64 h-64 bg-primary/10 top-1/2 left-1/3",
        delay: 4.5
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 40 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
        className: "relative z-10 w-full max-w-md",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 -z-10 rounded-2xl bg-primary/10 blur-2xl scale-105" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl neon-border bg-card/80 backdrop-blur-xl p-8 sm:p-10 shadow-2xl", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { scale: 0.8, opacity: 0 },
                animate: { scale: 1, opacity: 1 },
                transition: { delay: 0.15, duration: 0.4, type: "spring" },
                className: "flex justify-center mb-6",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center w-14 h-14 rounded-xl gradient-bg glow-blue", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-7 h-7 text-primary-foreground" }) })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 12 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.2, duration: 0.45 },
                className: "text-center mb-8",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-2xl sm:text-3xl font-bold mb-2", children: [
                    "Welcome back to ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "Restus" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: "Sign in securely with Internet Identity — no password required." })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 10 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.3, duration: 0.4 },
                className: "grid grid-cols-3 gap-3 mb-8",
                children: [
                  { icon: ShieldCheck, label: "Secure" },
                  { icon: Zap, label: "Instant" },
                  { icon: Sparkles, label: "Private" }
                ].map(({ icon: Icon, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex flex-col items-center gap-1.5 p-3 rounded-lg bg-secondary/60 border border-border/50",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-primary" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium", children: label })
                    ]
                  },
                  label
                ))
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 10 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.38, duration: 0.4 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.button,
                  {
                    "data-ocid": "login-ii-btn",
                    onClick: handleLogin,
                    disabled: isLoading,
                    whileHover: { scale: 1.02 },
                    whileTap: { scale: 0.98 },
                    className: "w-full py-3.5 px-6 rounded-xl gradient-bg glow-blue font-display font-semibold text-primary-foreground text-sm transition-smooth disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2.5 shadow-lg",
                    children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" }),
                      "Connecting…"
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-4 h-4" }),
                      "Sign In with Internet Identity"
                    ] })
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: error && /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                "data-ocid": "login-error",
                initial: { opacity: 0, y: -6, height: 0 },
                animate: { opacity: 1, y: 0, height: "auto" },
                exit: { opacity: 0, y: -6, height: 0 },
                transition: { duration: 0.25 },
                className: "mt-4 px-4 py-3 rounded-lg bg-destructive/15 border border-destructive/40 text-destructive-foreground text-sm text-center",
                children: error
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { delay: 0.5, duration: 0.4 },
                className: "mt-5 text-center text-xs text-muted-foreground",
                children: "Internet Identity is a cryptographic authentication system — secure, anonymous, and passwordless."
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { delay: 0.55, duration: 0.4 },
                className: "mt-6 pt-5 border-t border-border/50 text-center text-sm text-muted-foreground",
                children: [
                  "Don't have an account?",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: "/signup",
                      "data-ocid": "login-signup-link",
                      className: "text-primary font-medium hover:underline transition-colors",
                      children: "Sign up"
                    }
                  )
                ]
              }
            )
          ] })
        ]
      }
    )
  ] });
}
export {
  LoginPage as default
};
