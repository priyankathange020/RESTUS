import { c as createLucideIcon, t as useInternetIdentity, w as useNavigate, j as reactExports, o as jsxRuntimeExports, q as motion, A as AnimatePresence } from "./index-CuOJWkYC.js";
import { S as ShieldCheck } from "./shield-check-DWzP3-ZF.js";
import { F as FileText } from "./file-text-DbGoE4NS.js";
import { Z as Zap } from "./zap-BDhnLt5g.js";
import { M as Mail } from "./mail-CadDH1OB.js";
import { C as CircleCheck } from "./circle-check-BGBPhMjl.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }]
];
const Smartphone = createLucideIcon("smartphone", __iconNode);
const features = [
  {
    icon: ShieldCheck,
    text: "Scan unlimited URLs, emails, and SMS",
    color: "text-primary"
  },
  {
    icon: FileText,
    text: "Get detailed AI-powered risk reports",
    color: "text-accent"
  },
  {
    icon: Zap,
    text: "Export reports as TXT instantly",
    color: "text-primary"
  },
  {
    icon: Mail,
    text: "Real-time phishing detection engine",
    color: "text-accent"
  },
  {
    icon: Smartphone,
    text: "Fully responsive — use on any device",
    color: "text-primary"
  },
  {
    icon: CircleCheck,
    text: "No password to forget or lose",
    color: "text-accent"
  }
];
function FloatingOrb({
  className,
  delay = 0
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className: `absolute rounded-full blur-3xl pointer-events-none ${className}`,
      animate: {
        y: [0, -20, 0],
        opacity: [0.35, 0.65, 0.35],
        scale: [1, 1.1, 1]
      },
      transition: {
        duration: 8,
        repeat: Number.POSITIVE_INFINITY,
        delay,
        ease: "easeInOut"
      }
    }
  );
}
function SignupPage() {
  const { login, identity, isLoginSuccess } = useInternetIdentity();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (identity && isLoginSuccess) {
      navigate({ to: "/dashboard" });
    }
  }, [identity, isLoginSuccess, navigate]);
  const handleSignup = async () => {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-screen bg-background flex items-center justify-center overflow-hidden bg-grid px-4 py-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      FloatingOrb,
      {
        className: "w-96 h-96 bg-accent/20 -top-32 -right-24",
        delay: 0
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      FloatingOrb,
      {
        className: "w-80 h-80 bg-primary/20 bottom-0 -left-16",
        delay: 3
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      FloatingOrb,
      {
        className: "w-56 h-56 bg-accent/10 top-1/3 right-1/4",
        delay: 5
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 48 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
        className: "relative z-10 w-full max-w-lg",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 -z-10 rounded-2xl bg-accent/10 blur-2xl scale-105" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl neon-border-purple bg-card/80 backdrop-blur-xl p-8 sm:p-10 shadow-2xl", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { scale: 0.75, opacity: 0 },
                animate: { scale: 1, opacity: 1 },
                transition: { delay: 0.15, duration: 0.45, type: "spring" },
                className: "flex justify-center mb-6",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center w-14 h-14 rounded-xl gradient-bg glow-purple", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-7 h-7 text-primary-foreground" }) })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 14 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.2, duration: 0.45 },
                className: "text-center mb-6",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-2xl sm:text-3xl font-bold mb-2", children: [
                    "Join ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "Restus" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: "Create your account in seconds with Internet Identity — no email or password needed." })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.ul,
              {
                initial: "hidden",
                animate: "visible",
                variants: {
                  hidden: {},
                  visible: {
                    transition: { staggerChildren: 0.07, delayChildren: 0.28 }
                  }
                },
                className: "space-y-2.5 mb-8",
                "data-ocid": "signup-features-list",
                children: features.map(({ icon: Icon, text, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.li,
                  {
                    variants: {
                      hidden: { opacity: 0, x: -16 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: { duration: 0.35 }
                      }
                    },
                    className: "flex items-center gap-3 text-sm text-foreground/80",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: `flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-secondary/80 ${color}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3.5 h-3.5" })
                        }
                      ),
                      text
                    ]
                  },
                  text
                ))
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 10 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.55, duration: 0.4 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.button,
                  {
                    "data-ocid": "signup-ii-btn",
                    onClick: handleSignup,
                    disabled: isLoading,
                    whileHover: { scale: 1.02 },
                    whileTap: { scale: 0.98 },
                    className: "w-full py-3.5 px-6 rounded-xl gradient-bg glow-purple font-display font-semibold text-primary-foreground text-sm transition-smooth disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2.5 shadow-lg",
                    children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" }),
                      "Connecting…"
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-4 h-4" }),
                      "Get Started with Internet Identity"
                    ] })
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: error && /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                "data-ocid": "signup-error",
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
                transition: { delay: 0.68, duration: 0.4 },
                className: "mt-5 text-center text-xs text-muted-foreground",
                children: "Internet Identity uses cryptographic keys — no email, no password, no data leaks."
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { delay: 0.72, duration: 0.4 },
                className: "mt-6 pt-5 border-t border-border/50 text-center text-sm text-muted-foreground",
                children: [
                  "Already have an account?",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: "/login",
                      "data-ocid": "signup-login-link",
                      className: "text-primary font-medium hover:underline transition-colors",
                      children: "Sign in"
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
  SignupPage as default
};
