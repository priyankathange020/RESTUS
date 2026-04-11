import { K as useRouterState, c as createLucideIcon, t as useInternetIdentity, N as useQueryClient, o as jsxRuntimeExports, q as motion, L as Link, S as Shield } from "./index-CuOJWkYC.js";
import { B as Button } from "./button-Bh3hH50S.js";
function useLocation(opts) {
  return useRouterState({
    select: (state) => state.location
  });
}
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
  ["rect", { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" }],
  ["rect", { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" }],
  ["rect", { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" }]
];
const LayoutDashboard = createLucideIcon("layout-dashboard", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
];
const LogOut = createLucideIcon("log-out", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
  ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
  ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
  ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }]
];
const Scan = createLucideIcon("scan", __iconNode);
function Layout({
  children,
  hideHeader,
  hideFooter
}) {
  const { identity, clear, login, isLoginSuccess } = useInternetIdentity();
  const queryClient = useQueryClient();
  const location = useLocation();
  const isAuthenticated = !!identity;
  const handleLogout = async () => {
    await clear();
    queryClient.clear();
  };
  const handleLogin = async () => {
    try {
      await login();
    } catch (err) {
      const error = err;
      if ((error == null ? void 0 : error.message) === "User is already authenticated") {
        await clear();
        setTimeout(() => login(), 300);
      }
    }
  };
  const navLinks = isAuthenticated ? [{ label: "Dashboard", href: "/dashboard", icon: LayoutDashboard }] : [{ label: "Contact", href: "/contact", icon: null }];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col bg-background", children: [
    !hideHeader && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.header,
      {
        initial: { y: -20, opacity: 0 },
        animate: { y: 0, opacity: 1 },
        transition: { duration: 0.4, ease: "easeOut" },
        className: "sticky top-0 z-50 bg-card/80 border-b border-border/60 backdrop-blur-xl",
        "data-ocid": "main-nav",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/",
              className: "flex items-center gap-2.5 group",
              "aria-label": "Restus home",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    whileHover: { rotate: 15, scale: 1.1 },
                    transition: { type: "spring", stiffness: 300 },
                    className: "w-8 h-8 rounded-lg gradient-bg flex items-center justify-center glow-blue-sm",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4 text-white" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col leading-none", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-lg gradient-text tracking-tight", children: "Restus" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-[10px] font-body hidden sm:block", children: "Smart AI Shield Against Phishing" })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "nav",
            {
              className: "hidden md:flex items-center gap-1",
              "aria-label": "Primary navigation",
              children: navLinks.map(({ label, href }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: href,
                  className: `px-3 py-2 rounded-md text-sm font-medium transition-colors-smooth ${location.pathname === href ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground hover:bg-muted/60"}`,
                  children: label
                },
                href
              ))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              whileHover: { scale: 1.03 },
              whileTap: { scale: 0.97 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  onClick: handleLogout,
                  className: "text-muted-foreground hover:text-destructive gap-1.5",
                  "data-ocid": "sign-out-btn",
                  "aria-label": "Sign out",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-3.5 h-3.5" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Sign Out" })
                  ]
                }
              )
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                whileHover: { scale: 1.03 },
                whileTap: { scale: 0.97 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    asChild: true,
                    className: "text-muted-foreground hover:text-foreground",
                    "data-ocid": "login-btn",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/login", children: "Login" })
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                whileHover: { scale: 1.03 },
                whileTap: { scale: 0.97 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    onClick: handleLogin,
                    className: "gradient-bg glow-blue-sm text-white font-semibold border-0 hover:opacity-90",
                    "data-ocid": "get-started-btn",
                    disabled: isLoginSuccess === false && !isAuthenticated && !identity,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Scan, { className: "w-3.5 h-3.5 mr-1.5" }),
                      "Get Started"
                    ]
                  }
                )
              }
            )
          ] }) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 flex flex-col", children }),
    !hideFooter && /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "bg-card/60 border-t border-border/60 py-8 mt-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 sm:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6 rounded gradient-bg flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-3 h-3 text-white" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-sm gradient-text", children: "Restus" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "— Smart AI Shield Against Phishing" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-xs text-center sm:text-right", children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        ".",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== "undefined" ? window.location.hostname : ""
            )}`,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "hover:text-primary transition-colors-smooth underline underline-offset-2",
            children: "Built with love using caffeine.ai"
          }
        )
      ] })
    ] }) }) })
  ] });
}
export {
  Layout as L,
  Scan as S
};
