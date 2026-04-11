import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import { Shield } from "lucide-react";
import { motion } from "motion/react";
import { type ReactNode, useEffect } from "react";

interface ProtectedRouteProps {
  children: ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { identity, isLoginSuccess } = useInternetIdentity();
  const navigate = useNavigate();

  const isAuthenticated = !!identity;
  const isLoading = !isLoginSuccess && !isAuthenticated;

  useEffect(() => {
    if (isLoginSuccess && !isAuthenticated) {
      navigate({ to: "/login" });
    }
  }, [isLoginSuccess, isAuthenticated, navigate]);

  if (isLoading) {
    return (
      <div
        className="min-h-screen bg-background flex items-center justify-center"
        data-ocid="auth-loading"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col items-center gap-6"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
            className="w-16 h-16 rounded-full gradient-bg flex items-center justify-center glow-blue"
          >
            <Shield className="w-8 h-8 text-white" />
          </motion.div>
          <div className="text-center">
            <p className="text-foreground font-display font-semibold">
              Verifying identity…
            </p>
            <p className="text-muted-foreground text-sm mt-1">
              Please wait while we authenticate you
            </p>
          </div>
          <div className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full bg-primary"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{
                  duration: 1.2,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: i * 0.2,
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div
        className="min-h-screen bg-background flex items-center justify-center"
        data-ocid="auth-denied"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-sm px-6"
        >
          <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4 border border-destructive/30">
            <Shield className="w-8 h-8 text-destructive" />
          </div>
          <h2 className="font-display font-bold text-xl text-foreground mb-2">
            Access Restricted
          </h2>
          <p className="text-muted-foreground text-sm">
            You must sign in to access this page.
          </p>
        </motion.div>
      </div>
    );
  }

  return <>{children}</>;
}
