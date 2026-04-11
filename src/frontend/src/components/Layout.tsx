import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useLocation } from "@tanstack/react-router";
import { LayoutDashboard, LogOut, Scan, Shield } from "lucide-react";
import { motion } from "motion/react";
import type { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
  hideHeader?: boolean;
  hideFooter?: boolean;
}

export default function Layout({
  children,
  hideHeader,
  hideFooter,
}: LayoutProps) {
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
    } catch (err: unknown) {
      const error = err as Error;
      if (error?.message === "User is already authenticated") {
        await clear();
        setTimeout(() => login(), 300);
      }
    }
  };

  const navLinks = isAuthenticated
    ? [{ label: "Dashboard", href: "/dashboard", icon: LayoutDashboard }]
    : [{ label: "Contact", href: "/contact", icon: null }];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* HEADER */}
      {!hideHeader && (
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="sticky top-0 z-50 bg-card/80 border-b border-border/60 backdrop-blur-xl"
          data-ocid="main-nav"
        >
          <div className="container mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2.5 group"
              aria-label="Restus home"
            >
              <motion.div
                whileHover={{ rotate: 15, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center glow-blue-sm"
              >
                <Shield className="w-4 h-4 text-white" />
              </motion.div>
              <div className="flex flex-col leading-none">
                <span className="font-display font-bold text-lg gradient-text tracking-tight">
                  Restus
                </span>
                <span className="text-muted-foreground text-[10px] font-body hidden sm:block">
                  Smart AI Shield Against Phishing
                </span>
              </div>
            </Link>

            {/* Nav */}
            <nav
              className="hidden md:flex items-center gap-1"
              aria-label="Primary navigation"
            >
              {navLinks.map(({ label, href }) => (
                <Link
                  key={href}
                  to={href}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors-smooth ${
                    location.pathname === href
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  }`}
                >
                  {label}
                </Link>
              ))}
            </nav>

            {/* Auth CTAs */}
            <div className="flex items-center gap-2">
              {isAuthenticated ? (
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleLogout}
                    className="text-muted-foreground hover:text-destructive gap-1.5"
                    data-ocid="sign-out-btn"
                    aria-label="Sign out"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Sign Out</span>
                  </Button>
                </motion.div>
              ) : (
                <>
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <Button
                      variant="ghost"
                      size="sm"
                      asChild
                      className="text-muted-foreground hover:text-foreground"
                      data-ocid="login-btn"
                    >
                      <Link to="/login">Login</Link>
                    </Button>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <Button
                      size="sm"
                      onClick={handleLogin}
                      className="gradient-bg glow-blue-sm text-white font-semibold border-0 hover:opacity-90"
                      data-ocid="get-started-btn"
                      disabled={
                        isLoginSuccess === false &&
                        !isAuthenticated &&
                        !identity
                      }
                    >
                      <Scan className="w-3.5 h-3.5 mr-1.5" />
                      Get Started
                    </Button>
                  </motion.div>
                </>
              )}
            </div>
          </div>
        </motion.header>
      )}

      {/* MAIN */}
      <main className="flex-1 flex flex-col">{children}</main>

      {/* FOOTER */}
      {!hideFooter && (
        <footer className="bg-card/60 border-t border-border/60 py-8 mt-auto">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded gradient-bg flex items-center justify-center">
                  <Shield className="w-3 h-3 text-white" />
                </div>
                <span className="font-display font-semibold text-sm gradient-text">
                  Restus
                </span>
                <span className="text-muted-foreground text-xs">
                  — Smart AI Shield Against Phishing
                </span>
              </div>
              <p className="text-muted-foreground text-xs text-center sm:text-right">
                © {new Date().getFullYear()}.{" "}
                <a
                  href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                    typeof window !== "undefined"
                      ? window.location.hostname
                      : "",
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors-smooth underline underline-offset-2"
                >
                  Built with love using caffeine.ai
                </a>
              </p>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
