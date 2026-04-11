import { c as createLucideIcon, f as frame, z as isMotionValue, J as JSAnimation, j as reactExports, M as MotionConfigContext, o as jsxRuntimeExports, B as useParams, C as useGetReport, w as useNavigate, q as motion, D as useExportTxt, E as ue } from "./index-CuOJWkYC.js";
import { S as ShieldAlert, B as Badge } from "./badge-DDf110CO.js";
import { c as cn, B as Button } from "./button-Bh3hH50S.js";
import { S as ShieldCheck } from "./shield-check-DWzP3-ZF.js";
import { Z as Zap } from "./zap-BDhnLt5g.js";
import { F as FileText } from "./file-text-DbGoE4NS.js";
import { u as useTransform, a as useMotionValue } from "./use-transform-B94xNfMH.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$6 = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode$6);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
];
const Download = createLucideIcon("download", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
];
const RefreshCw = createLucideIcon("refresh-cw", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode);
function attachFollow(value, source, options = {}) {
  const initialValue = value.get();
  let activeAnimation = null;
  let latestValue = initialValue;
  let latestSetter;
  const unit = typeof initialValue === "string" ? initialValue.replace(/[\d.-]/g, "") : void 0;
  const stopAnimation = () => {
    if (activeAnimation) {
      activeAnimation.stop();
      activeAnimation = null;
    }
    value.animation = void 0;
  };
  const startAnimation = () => {
    const currentValue = asNumber(value.get());
    const targetValue = asNumber(latestValue);
    if (currentValue === targetValue) {
      stopAnimation();
      return;
    }
    const velocity = activeAnimation ? activeAnimation.getGeneratorVelocity() : value.getVelocity();
    stopAnimation();
    activeAnimation = new JSAnimation({
      keyframes: [currentValue, targetValue],
      velocity,
      // Default to spring if no type specified (matches useSpring behavior)
      type: "spring",
      restDelta: 1e-3,
      restSpeed: 0.01,
      ...options,
      onUpdate: latestSetter
    });
  };
  const scheduleAnimation = () => {
    var _a;
    startAnimation();
    value.animation = activeAnimation ?? void 0;
    (_a = value["events"].animationStart) == null ? void 0 : _a.notify();
    activeAnimation == null ? void 0 : activeAnimation.then(() => {
      var _a2;
      value.animation = void 0;
      (_a2 = value["events"].animationComplete) == null ? void 0 : _a2.notify();
    });
  };
  value.attach((v, set) => {
    latestValue = v;
    latestSetter = (latest) => set(parseValue(latest, unit));
    frame.postRender(scheduleAnimation);
  }, stopAnimation);
  if (isMotionValue(source)) {
    let skipNextAnimation = options.skipInitialAnimation === true;
    const removeSourceOnChange = source.on("change", (v) => {
      if (skipNextAnimation) {
        skipNextAnimation = false;
        value.jump(parseValue(v, unit), false);
      } else {
        value.set(parseValue(v, unit));
      }
    });
    const removeValueOnDestroy = value.on("destroy", removeSourceOnChange);
    return () => {
      removeSourceOnChange();
      removeValueOnDestroy();
    };
  }
  return stopAnimation;
}
function parseValue(v, unit) {
  return unit ? v + unit : v;
}
function asNumber(v) {
  return typeof v === "number" ? v : parseFloat(v);
}
function useFollowValue(source, options = {}) {
  const { isStatic } = reactExports.useContext(MotionConfigContext);
  const getFromSource = () => isMotionValue(source) ? source.get() : source;
  if (isStatic) {
    return useTransform(getFromSource);
  }
  const value = useMotionValue(getFromSource());
  reactExports.useInsertionEffect(() => {
    return attachFollow(value, source, options);
  }, [value, JSON.stringify(options)]);
  return value;
}
function useSpring(source, options = {}) {
  return useFollowValue(source, { type: "spring", ...options });
}
function Card({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card",
      className: cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        className
      ),
      ...props
    }
  );
}
function Skeleton({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "skeleton",
      className: cn("bg-accent animate-pulse rounded-md", className),
      ...props
    }
  );
}
const VERDICT_CONFIG = {
  Safe: {
    color: "verdict-safe",
    glow: "shadow-[0_0_24px_#22c55e66,0_0_48px_#22c55e33]",
    bg: "verdict-safe-bg",
    border: "verdict-safe-bg",
    icon: ShieldCheck,
    pulse: false,
    label: "Safe"
  },
  Suspicious: {
    color: "verdict-suspicious",
    glow: "shadow-[0_0_24px_#f59e0b66,0_0_48px_#f59e0b33]",
    bg: "verdict-suspicious-bg",
    border: "verdict-suspicious-bg",
    icon: TriangleAlert,
    pulse: false,
    label: "Suspicious"
  },
  Phishing: {
    color: "verdict-phishing",
    glow: "shadow-[0_0_24px_#ef444466,0_0_48px_#ef444433]",
    bg: "verdict-phishing-bg",
    border: "verdict-phishing-bg",
    icon: CircleX,
    pulse: true,
    label: "Phishing"
  }
};
function scoreColor(score) {
  if (score >= 70) return "#ef4444";
  if (score >= 35) return "#f59e0b";
  return "#22c55e";
}
function RiskScoreBar({ score }) {
  const ref = reactExports.useRef(null);
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { duration: 1500, bounce: 0.1 });
  const color = scoreColor(score);
  reactExports.useEffect(() => {
    const timer = setTimeout(() => motionVal.set(score), 200);
    return () => clearTimeout(timer);
  }, [score, motionVal]);
  reactExports.useEffect(() => {
    const unsub = spring.on("change", (v) => {
      if (ref.current) {
        ref.current.style.width = `${v}%`;
        ref.current.style.boxShadow = `0 0 12px ${color}99, 0 0 24px ${color}44`;
      }
    });
    return unsub;
  }, [spring, color]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between mb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-body text-muted-foreground uppercase tracking-wider", children: "Risk Score" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.span,
        {
          initial: { opacity: 0, scale: 0.5 },
          animate: { opacity: 1, scale: 1 },
          transition: { delay: 0.4, duration: 0.5, type: "spring" },
          className: "text-4xl font-display font-bold tabular-nums",
          style: { color },
          children: [
            score,
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl text-muted-foreground font-normal", children: "/100" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-4 rounded-full bg-secondary overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0 opacity-20",
          style: {
            background: "linear-gradient(90deg, #22c55e 0%, #f59e0b 50%, #ef4444 100%)"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          ref,
          className: "h-full rounded-full transition-none",
          style: {
            width: "0%",
            background: `linear-gradient(90deg, ${color}aa, ${color})`
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex", children: [35, 70].map((tick) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute top-0 bottom-0 w-px bg-background/60",
          style: { left: `${tick}%` }
        },
        tick
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-muted-foreground mt-1 px-px", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Safe" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Suspicious" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Phishing" })
    ] })
  ] });
}
function ReportSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 py-10 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-48 rounded-lg" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 w-full rounded-2xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 w-full rounded-2xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full rounded-2xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full rounded-2xl" })
  ] });
}
function Section({
  children,
  delay = 0
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 24 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.5, delay, ease: "easeOut" },
      children
    }
  );
}
function ReportView({ report }) {
  const navigate = useNavigate();
  const exportTxt = useExportTxt();
  const cfg = VERDICT_CONFIG[report.verdict];
  const VerdictIcon = cfg.icon;
  const scanTypeLabel = {
    url: "URL Scan",
    email: "Email Scan",
    sms: "SMS Scan"
  };
  function handleExportTxt() {
    exportTxt.mutate(report.id, {
      onSuccess: (result) => {
        const blob = new Blob([result.content], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = result.filename;
        a.click();
        URL.revokeObjectURL(url);
        ue.success("Report downloaded successfully");
      },
      onError: () => ue.error("Failed to export report")
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 py-10 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { delay: 0, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Scan Report" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1 text-muted-foreground text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: new Date(Number(report.timestamp)).toLocaleString(void 0, {
            dateStyle: "medium",
            timeStyle: "short"
          }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Badge,
        {
          variant: "secondary",
          className: "self-start sm:self-auto font-body text-xs px-3 py-1 border border-border/60",
          "data-ocid": "scan-type-badge",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3 h-3 mr-1" }),
            scanTypeLabel[report.scanType] ?? report.scanType
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { delay: 0.1, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Card,
      {
        className: `p-8 flex flex-col items-center gap-4 border ${cfg.border} ${cfg.bg}`,
        "data-ocid": "verdict-card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { scale: 0, rotate: -20 },
              animate: { scale: 1, rotate: 0 },
              transition: {
                delay: 0.2,
                type: "spring",
                stiffness: 200,
                damping: 18
              },
              className: `rounded-full p-5 ${cfg.bg} border ${cfg.border} ${cfg.glow}`,
              children: cfg.pulse ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  animate: { scale: [1, 1.08, 1] },
                  transition: {
                    duration: 1.4,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(VerdictIcon, { className: `w-12 h-12 ${cfg.color}` })
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(VerdictIcon, { className: `w-12 h-12 ${cfg.color}` })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.p,
            {
              initial: { opacity: 0, y: 8 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.35 },
              className: `text-4xl font-display font-black tracking-tight ${cfg.color}`,
              children: cfg.label
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.p,
            {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { delay: 0.45 },
              className: "text-muted-foreground text-sm text-center max-w-xs",
              children: [
                report.verdict === "Safe" && "No significant phishing signals detected.",
                report.verdict === "Suspicious" && "Exercise caution — some phishing characteristics found.",
                report.verdict === "Phishing" && "High confidence phishing attempt — do not interact."
              ]
            }
          )
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { delay: 0.2, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Card,
      {
        className: "p-6 border border-border/60 bg-card",
        "data-ocid": "risk-score-card",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(RiskScoreBar, { score: report.riskScore })
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { delay: 0.3, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Card,
      {
        className: "p-6 neon-border bg-card",
        "data-ocid": "ai-explanation-card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-md gradient-bg flex items-center justify-center glow-blue-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "w-4 h-4 text-white" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground", children: "AI Analysis" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.p,
            {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { delay: 0.5, duration: 0.6 },
              className: "text-muted-foreground leading-relaxed font-body",
              children: report.explanation
            }
          )
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { delay: 0.4, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Card,
      {
        className: "p-6 border border-border/60 bg-card",
        "data-ocid": "indicators-card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: `font-display font-semibold mb-4 ${report.verdict === "Phishing" ? "verdict-phishing" : report.verdict === "Suspicious" ? "verdict-suspicious" : "verdict-safe"}`,
              children: "Threat Indicators"
            }
          ),
          report.verdict === "Safe" && report.indicators[0] === "No threats detected" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { delay: 0.55 },
              className: "flex items-center gap-3 py-4 verdict-safe",
              "data-ocid": "no-threats-state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-5 h-5 flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body", children: "No threats detected — this content appears safe." })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", "data-ocid": "indicators-list", children: report.indicators.map((indicator, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.li,
            {
              initial: { opacity: 0, x: -20 },
              animate: { opacity: 1, x: 0 },
              transition: {
                delay: 0.5 + i * 0.08,
                duration: 0.35,
                ease: "easeOut"
              },
              className: `flex items-start gap-3 text-sm font-body py-2 px-3 rounded-lg border ${report.verdict === "Phishing" ? "verdict-phishing-bg verdict-phishing" : report.verdict === "Suspicious" ? "verdict-suspicious-bg verdict-suspicious" : "verdict-safe-bg verdict-safe"}`,
              "data-ocid": `indicator-row-${i}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `mt-0.5 w-4 h-4 flex-shrink-0 rounded-full flex items-center justify-center text-[10px] font-bold border ${report.verdict === "Phishing" ? "border-[#ef4444]/60 bg-[#ef4444]/20" : report.verdict === "Suspicious" ? "border-[#f59e0b]/60 bg-[#f59e0b]/20" : "border-[#22c55e]/60 bg-[#22c55e]/20"}`,
                    children: i + 1
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "min-w-0 break-words", children: indicator })
              ]
            },
            indicator
          )) })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { delay: 0.5, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Card,
      {
        className: "p-6 border border-border/60 bg-card",
        "data-ocid": "content-card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground mb-3", children: "Content Analyzed" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-secondary/60 rounded-lg px-4 py-3 font-mono text-sm text-muted-foreground break-all line-clamp-3 border border-border/40", children: report.content }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-2", children: [
            "Scan type:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium uppercase", children: report.scanType })
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { delay: 0.6, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col sm:flex-row gap-3",
          "data-ocid": "report-actions",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                onClick: handleExportTxt,
                disabled: exportTxt.isPending,
                variant: "outline",
                className: "flex-1 border-border/60 hover:border-primary/50 hover:glow-blue-sm transition-smooth group",
                "data-ocid": "export-txt-btn",
                children: [
                  exportTxt.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-4 h-4 mr-2 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4 mr-2 group-hover:scale-110 transition-transform duration-200" }),
                  "Download as TXT"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                onClick: () => navigate({ to: "/dashboard" }),
                className: "flex-1 gradient-bg border-0 text-white font-semibold glow-blue hover:opacity-90 transition-smooth",
                "data-ocid": "scan-again-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4 mr-2" }),
                  "Scan Again"
                ]
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { delay: 0.8 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              size: "sm",
              onClick: () => navigate({ to: "/dashboard" }),
              className: "text-muted-foreground hover:text-foreground w-full mt-1 transition-colors-smooth",
              "data-ocid": "back-dashboard-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-3.5 h-3.5 mr-1.5" }),
                "Back to Dashboard"
              ]
            }
          )
        }
      )
    ] })
  ] });
}
function ReportNotFound() {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-background flex items-center justify-center px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      className: "text-center max-w-sm",
      "data-ocid": "report-not-found",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-destructive/10 border border-destructive/30 flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "w-8 h-8 text-destructive" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground mb-2", children: "Report Not Found" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: "This report may have expired or doesn't exist. Reports are stored per session." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: () => navigate({ to: "/dashboard" }),
            className: "gradient-bg border-0 text-white glow-blue",
            children: "Go to Dashboard"
          }
        )
      ]
    }
  ) });
}
function ReportPage() {
  const { reportId } = useParams({ from: "/report/$reportId" });
  const { data: report, isLoading } = useGetReport(reportId);
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "min-h-screen bg-background bg-grid",
        "data-ocid": "report-loading",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReportSkeleton, {})
      }
    );
  }
  if (!report) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-background bg-grid", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReportNotFound, {}) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-background bg-grid", "data-ocid": "report-page", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReportView, { report }) });
}
export {
  ReportPage as default
};
