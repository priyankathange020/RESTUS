import { c as createLucideIcon, t as useInternetIdentity, w as useNavigate, j as reactExports, x as useSubmitScan, y as useScanHistory, o as jsxRuntimeExports, q as motion, S as Shield, A as AnimatePresence } from "./index-CuOJWkYC.js";
import { B as Badge, S as ShieldAlert } from "./badge-DDf110CO.js";
import { B as Button } from "./button-Bh3hH50S.js";
import { L as Layout, S as Scan } from "./Layout-DgD1Qvx-.js";
import { G as Globe, M as MessageSquare } from "./message-square-Bqanj3lS.js";
import { M as Mail } from "./mail-CadDH1OB.js";
import { S as Sparkles } from "./sparkles-Dij_3HTu.js";
import { S as ShieldCheck } from "./shield-check-DWzP3-ZF.js";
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
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m14.5 9.5-5 5", key: "17q4r4" }],
  ["path", { d: "m9.5 9.5 5 5", key: "18nt4w" }]
];
const ShieldX = createLucideIcon("shield-x", __iconNode);
const verdictConfig = {
  Safe: {
    label: "Safe",
    className: "verdict-safe-bg verdict-safe",
    Icon: ShieldCheck
  },
  Suspicious: {
    label: "Suspicious",
    className: "verdict-suspicious-bg verdict-suspicious",
    Icon: ShieldAlert
  },
  Phishing: {
    label: "Phishing",
    className: "bg-destructive/15 text-destructive border-destructive/30",
    Icon: ShieldX
  }
};
const TABS = [
  {
    id: "url",
    label: "URL",
    Icon: Globe,
    placeholder: "Enter a URL to scan (e.g., https://suspicious-site.com)",
    multi: false
  },
  {
    id: "email",
    label: "Email",
    Icon: Mail,
    placeholder: "Paste email content here…",
    multi: true
  },
  {
    id: "sms",
    label: "SMS",
    Icon: MessageSquare,
    placeholder: "Paste SMS message here…",
    multi: true
  }
];
function ScanningOverlay() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      className: "absolute inset-0 rounded-xl flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm z-10",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center justify-center mb-5", children: [
          [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "absolute rounded-full border border-primary/60",
              style: { width: 40 + i * 32, height: 40 + i * 32 },
              animate: { scale: [1, 1.18, 1], opacity: [0.7, 0.2, 0.7] },
              transition: {
                duration: 1.8,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.35,
                ease: "easeInOut"
              }
            },
            i
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              animate: { rotate: 360 },
              transition: {
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear"
              },
              className: "w-10 h-10 rounded-full gradient-bg flex items-center justify-center glow-blue z-10",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Scan, { className: "w-5 h-5 text-white" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.p,
          {
            animate: { opacity: [0.5, 1, 0.5] },
            transition: { duration: 1.4, repeat: Number.POSITIVE_INFINITY },
            className: "text-sm font-display font-semibold gradient-text",
            children: "Analyzing with AI…"
          }
        )
      ]
    }
  );
}
function RecentScanCard({
  scan,
  index,
  onClick
}) {
  const { label, className, Icon } = verdictConfig[scan.verdict];
  const typeIcon = {
    url: Globe,
    email: Mail,
    sms: MessageSquare
  };
  const TypeIcon = typeIcon[scan.scanType];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.button,
    {
      type: "button",
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.35, delay: index * 0.08 },
      whileHover: { y: -2 },
      onClick,
      className: "w-full text-left rounded-xl border border-border bg-card p-4 card-hover-glow transition-smooth",
      "data-ocid": `recent-scan-row-${scan.id}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-secondary flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TypeIcon, { className: "w-4 h-4 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground uppercase tracking-wider mb-0.5", children: scan.scanType }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground truncate font-body", children: scan.content })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground tabular-nums", children: [
            scan.riskScore,
            "/100"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              variant: "outline",
              className: `text-xs font-semibold flex items-center gap-1 ${className}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3 h-3" }),
                label
              ]
            }
          )
        ] })
      ] })
    }
  );
}
function DashboardPage() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = reactExports.useState("url");
  const [inputValues, setInputValues] = reactExports.useState({
    url: "",
    email: "",
    sms: ""
  });
  const [scanError, setScanError] = reactExports.useState(null);
  const inputRef = reactExports.useRef(null);
  const submitScan = useSubmitScan();
  const { data: history = [] } = useScanHistory();
  const recentScans = history.slice(0, 3);
  const principal = (identity == null ? void 0 : identity.getPrincipal().toString()) ?? "";
  const shortPrincipal = principal ? `${principal.slice(0, 6)}…${principal.slice(-4)}` : "";
  const currentTab = TABS.find((t) => t.id === activeTab);
  const currentInput = inputValues[activeTab];
  const isScanning = submitScan.isPending;
  function handleTabChange(tab) {
    setActiveTab(tab);
    setScanError(null);
  }
  function handleInput(value) {
    setInputValues((prev) => ({ ...prev, [activeTab]: value }));
    setScanError(null);
  }
  async function handleScan() {
    const content = currentInput.trim();
    if (!content) {
      setScanError("Please enter content to scan.");
      return;
    }
    setScanError(null);
    try {
      const result = await submitScan.mutateAsync({
        scanType: activeTab,
        content
      });
      navigate({ to: "/report/$reportId", params: { reportId: result.id } });
    } catch {
      setScanError("Scan failed. Please try again.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-grid bg-background py-10 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45 },
        className: "flex items-center justify-between flex-wrap gap-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-2xl md:text-3xl font-bold text-foreground", children: [
              "Welcome back",
              shortPrincipal && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground font-mono text-base ml-2 font-normal", children: [
                "(",
                shortPrincipal,
                ")"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Scan URLs, emails, or SMS for phishing threats instantly." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/25", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-primary font-display", children: "Protected" })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, delay: 0.1 },
        className: "relative rounded-xl border border-border bg-card overflow-hidden",
        "data-ocid": "scanner-card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-0.5 w-full gradient-bg" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 md:p-8 space-y-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "relative flex gap-1 bg-secondary/50 rounded-lg p-1 w-fit",
                "data-ocid": "scanner-tabs",
                children: TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => handleTabChange(tab.id),
                    className: `relative z-10 flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-semibold font-display transition-colors duration-200 ${activeTab === tab.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`,
                    "data-ocid": `tab-${tab.id}`,
                    children: [
                      activeTab === tab.id && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.div,
                        {
                          layoutId: "activeTab",
                          className: "absolute inset-0 gradient-bg rounded-md glow-blue-sm",
                          transition: {
                            type: "spring",
                            stiffness: 380,
                            damping: 36
                          }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(tab.Icon, { className: "w-3.5 h-3.5 relative z-10" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative z-10", children: tab.label })
                    ]
                  },
                  tab.id
                ))
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0, x: 10 },
                  animate: { opacity: 1, x: 0 },
                  exit: { opacity: 0, x: -10 },
                  transition: { duration: 0.22 },
                  children: currentTab.multi ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "textarea",
                    {
                      ref: inputRef,
                      rows: 5,
                      value: currentInput,
                      onChange: (e) => handleInput(e.target.value),
                      placeholder: currentTab.placeholder,
                      disabled: isScanning,
                      className: "w-full rounded-lg border border-input bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground font-body resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/60 transition-smooth disabled:opacity-50",
                      "data-ocid": "scan-input"
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      ref: inputRef,
                      type: "text",
                      value: currentInput,
                      onChange: (e) => handleInput(e.target.value),
                      onKeyDown: (e) => e.key === "Enter" && handleScan(),
                      placeholder: currentTab.placeholder,
                      disabled: isScanning,
                      className: "w-full rounded-lg border border-input bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground font-body focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/60 transition-smooth disabled:opacity-50",
                      "data-ocid": "scan-input"
                    }
                  )
                },
                activeTab
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isScanning && /* @__PURE__ */ jsxRuntimeExports.jsx(ScanningOverlay, {}) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: scanError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: -8, scale: 0.97 },
                animate: { opacity: 1, y: 0, scale: 1 },
                exit: { opacity: 0, y: -8, scale: 0.97 },
                transition: { duration: 0.22 },
                className: "flex items-center gap-3 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3",
                "data-ocid": "scan-error",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldX, { className: "w-4 h-4 text-destructive shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-destructive font-body", children: scanError })
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                whileHover: { scale: 1.02 },
                whileTap: { scale: 0.98 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    onClick: handleScan,
                    disabled: isScanning || !currentInput.trim(),
                    className: "w-full h-12 text-base font-display font-semibold gradient-bg border-0 text-white glow-blue hover:opacity-90 transition-smooth disabled:opacity-40 disabled:cursor-not-allowed",
                    "data-ocid": "scan-submit",
                    children: isScanning ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.span,
                        {
                          animate: { rotate: 360 },
                          transition: {
                            duration: 1,
                            repeat: Number.POSITIVE_INFINITY,
                            ease: "linear"
                          },
                          className: "inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full"
                        }
                      ),
                      "Analyzing…"
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4" }),
                      "Scan Now"
                    ] })
                  }
                )
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, delay: 0.2 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-lg", children: "Recent Scans" }),
            recentScans.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs font-mono", children: recentScans.length })
          ] }),
          recentScans.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.97 },
              animate: { opacity: 1, scale: 1 },
              transition: { duration: 0.35 },
              className: "rounded-xl border border-border bg-card/60 py-12 flex flex-col items-center gap-4 text-center",
              "data-ocid": "empty-state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    animate: { y: [0, -6, 0] },
                    transition: {
                      duration: 2.5,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut"
                    },
                    className: "w-14 h-14 rounded-full gradient-glow-bg border border-primary/20 flex items-center justify-center",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-7 h-7 text-primary" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground mb-1", children: "No scans yet" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs", children: "Start by scanning a URL, email, or SMS message." })
                ] })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "recent-scans-list", children: recentScans.map((scan, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            RecentScanCard,
            {
              scan,
              index,
              onClick: () => navigate({
                to: "/report/$reportId",
                params: { reportId: scan.id }
              })
            },
            scan.id
          )) })
        ]
      }
    )
  ] }) }) });
}
export {
  DashboardPage as default
};
