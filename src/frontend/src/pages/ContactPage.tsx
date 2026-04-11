import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitContact } from "@/hooks/useScanner";
import type { ContactForm } from "@/types";
import { AnimatePresence, motion, useAnimation } from "motion/react";
import { useState } from "react";

// ---------------------------------------------------------------------------
// Animated checkmark SVG
// ---------------------------------------------------------------------------
function AnimatedCheckmark() {
  return (
    <div className="relative flex items-center justify-center w-20 h-20 mx-auto mb-6">
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle, oklch(0.62 0.26 300 / 0.3) 0%, transparent 70%)",
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1.4, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
      />
      <motion.div
        className="absolute inset-0 rounded-full border-2"
        style={{ borderColor: "oklch(0.62 0.26 300 / 0.8)" }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{
          delay: 0.1,
          duration: 0.4,
          type: "spring",
          stiffness: 200,
        }}
      />
      <svg
        viewBox="0 0 40 40"
        fill="none"
        className="w-10 h-10 relative z-10"
        aria-hidden="true"
      >
        <motion.path
          d="M10 21 L17 28 L30 13"
          stroke="oklch(0.62 0.26 300)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5, ease: "easeOut" }}
        />
      </svg>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Field wrapper with staggered entrance
// ---------------------------------------------------------------------------
interface FieldProps {
  index: number;
  children: React.ReactNode;
}
function AnimatedField({ index, children }: FieldProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: 0.15 + index * 0.1,
        duration: 0.45,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Neon input wrapper — glow on focus
// ---------------------------------------------------------------------------
interface NeonInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}
function NeonInput({ hasError, className = "", ...props }: NeonInputProps) {
  const [focused, setFocused] = useState(false);
  return (
    <motion.div
      animate={
        focused
          ? {
              boxShadow:
                "0 0 0 1px oklch(0.6 0.22 258 / 0.6), 0 0 16px oklch(0.6 0.22 258 / 0.25)",
            }
          : hasError
            ? {
                boxShadow:
                  "0 0 0 1px oklch(0.58 0.24 22 / 0.7), 0 0 12px oklch(0.58 0.24 22 / 0.2)",
              }
            : { boxShadow: "0 0 0 1px oklch(0.18 0.016 270)" }
      }
      transition={{ duration: 0.2 }}
      className="rounded-md"
    >
      <Input
        {...props}
        onFocus={(e) => {
          setFocused(true);
          props.onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          props.onBlur?.(e);
        }}
        className={`bg-secondary border-transparent focus:border-transparent focus-visible:ring-0 focus-visible:ring-offset-0 ${className}`}
      />
    </motion.div>
  );
}

interface NeonTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}
function NeonTextarea({
  hasError,
  className = "",
  ...props
}: NeonTextareaProps) {
  const [focused, setFocused] = useState(false);
  return (
    <motion.div
      animate={
        focused
          ? {
              boxShadow:
                "0 0 0 1px oklch(0.6 0.22 258 / 0.6), 0 0 16px oklch(0.6 0.22 258 / 0.25)",
            }
          : hasError
            ? {
                boxShadow:
                  "0 0 0 1px oklch(0.58 0.24 22 / 0.7), 0 0 12px oklch(0.58 0.24 22 / 0.2)",
              }
            : { boxShadow: "0 0 0 1px oklch(0.18 0.016 270)" }
      }
      transition={{ duration: 0.2 }}
      className="rounded-md"
    >
      <Textarea
        {...props}
        onFocus={(e) => {
          setFocused(true);
          props.onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          props.onBlur?.(e);
        }}
        className={`bg-secondary border-transparent focus:border-transparent focus-visible:ring-0 focus-visible:ring-offset-0 resize-none ${className}`}
      />
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Main page
// ---------------------------------------------------------------------------
const initialForm: ContactForm = { name: "", email: "", message: "" };
type FormErrors = Partial<Record<keyof ContactForm, string>>;

function validate(form: ContactForm): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = "Name is required.";
  if (!form.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!form.message.trim()) errors.message = "Message is required.";
  return errors;
}

export default function ContactPage() {
  const [form, setForm] = useState<ContactForm>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof ContactForm, boolean>>
  >({});
  const shakeControls = useAnimation();
  const submitContact = useSubmitContact();

  function handleChange(field: keyof ContactForm, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const e = validate({ ...form, [field]: value });
      setErrors((prev) => ({ ...prev, [field]: e[field] }));
    }
  }

  function handleBlur(field: keyof ContactForm) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const e = validate(form);
    setErrors((prev) => ({ ...prev, [field]: e[field] }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    const errs = validate(form);
    setErrors(errs);

    if (Object.keys(errs).length > 0) {
      await shakeControls.start({
        x: [0, -10, 10, -8, 8, -4, 4, 0],
        transition: { duration: 0.5, ease: "easeInOut" },
      });
      return;
    }

    submitContact.mutate(form);
  }

  const isSuccess = submitContact.isSuccess;
  const isError = submitContact.isError;
  const isPending = submitContact.isPending;

  return (
    <Layout>
      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10"
          style={{ background: "oklch(0.6 0.22 258)" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-10"
          style={{ background: "oklch(0.62 0.26 300)" }}
        />
        <div className="absolute inset-0 bg-grid opacity-40" />
      </div>

      <section className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-16">
        <motion.div
          className="w-full max-w-lg"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          {/* Header */}
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.45 }}
          >
            <h1 className="text-4xl font-display font-bold gradient-text mb-3">
              Get in Touch
            </h1>
            <p className="text-muted-foreground text-base">
              Have questions? We're here to help.
            </p>
          </motion.div>

          {/* Card */}
          <motion.div
            animate={shakeControls}
            className="bg-card rounded-2xl p-8 neon-border"
          >
            <AnimatePresence mode="wait">
              {isSuccess ? (
                /* ── Success state ── */
                <motion.div
                  key="success"
                  className="text-center py-8"
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.4, type: "spring", stiffness: 180 }}
                >
                  <AnimatedCheckmark />
                  <motion.h2
                    className="text-2xl font-display font-bold gradient-text mb-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.4 }}
                  >
                    Message Sent!
                  </motion.h2>
                  <motion.p
                    className="text-muted-foreground"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.75, duration: 0.35 }}
                  >
                    Thank you! We'll get back to you soon.
                  </motion.p>
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9, duration: 0.35 }}
                    className="mt-6"
                  >
                    <Button
                      variant="outline"
                      className="border-primary/40 text-primary hover:bg-primary/10"
                      onClick={() => {
                        submitContact.reset();
                        setForm(initialForm);
                        setTouched({});
                        setErrors({});
                      }}
                      data-ocid="contact-send-another"
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                </motion.div>
              ) : (
                /* ── Form state ── */
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  noValidate
                >
                  {/* Name */}
                  <AnimatedField index={0}>
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="contact-name"
                        className="text-foreground/80 text-sm font-medium"
                      >
                        Name
                      </Label>
                      <NeonInput
                        id="contact-name"
                        type="text"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        onBlur={() => handleBlur("name")}
                        hasError={!!errors.name}
                        aria-invalid={!!errors.name}
                        aria-describedby={
                          errors.name ? "contact-name-error" : undefined
                        }
                        data-ocid="contact-name-input"
                        autoComplete="name"
                      />
                      <AnimatePresence>
                        {errors.name && (
                          <motion.p
                            id="contact-name-error"
                            className="text-destructive text-xs"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            role="alert"
                          >
                            {errors.name}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </AnimatedField>

                  {/* Email */}
                  <AnimatedField index={1}>
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="contact-email"
                        className="text-foreground/80 text-sm font-medium"
                      >
                        Email
                      </Label>
                      <NeonInput
                        id="contact-email"
                        type="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        onBlur={() => handleBlur("email")}
                        hasError={!!errors.email}
                        aria-invalid={!!errors.email}
                        aria-describedby={
                          errors.email ? "contact-email-error" : undefined
                        }
                        data-ocid="contact-email-input"
                        autoComplete="email"
                      />
                      <AnimatePresence>
                        {errors.email && (
                          <motion.p
                            id="contact-email-error"
                            className="text-destructive text-xs"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            role="alert"
                          >
                            {errors.email}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </AnimatedField>

                  {/* Message */}
                  <AnimatedField index={2}>
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="contact-message"
                        className="text-foreground/80 text-sm font-medium"
                      >
                        Message
                      </Label>
                      <NeonTextarea
                        id="contact-message"
                        placeholder="How can we help you?"
                        rows={5}
                        value={form.message}
                        onChange={(e) =>
                          handleChange("message", e.target.value)
                        }
                        onBlur={() => handleBlur("message")}
                        hasError={!!errors.message}
                        aria-invalid={!!errors.message}
                        aria-describedby={
                          errors.message ? "contact-message-error" : undefined
                        }
                        data-ocid="contact-message-input"
                      />
                      <AnimatePresence>
                        {errors.message && (
                          <motion.p
                            id="contact-message-error"
                            className="text-destructive text-xs"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            role="alert"
                          >
                            {errors.message}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </AnimatedField>

                  {/* API error */}
                  <AnimatePresence>
                    {isError && (
                      <motion.p
                        className="text-destructive text-sm text-center rounded-lg py-2 px-3 bg-destructive/10 border border-destructive/30"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25 }}
                        role="alert"
                      >
                        Something went wrong. Please try again.
                      </motion.p>
                    )}
                  </AnimatePresence>

                  {/* Submit */}
                  <AnimatedField index={3}>
                    <motion.div
                      whileHover={{ scale: isPending ? 1 : 1.02 }}
                      whileTap={{ scale: isPending ? 1 : 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="pt-1"
                    >
                      <Button
                        type="submit"
                        disabled={isPending}
                        className="w-full h-11 font-semibold text-sm border-0 text-primary-foreground transition-smooth"
                        style={{
                          background: isPending
                            ? "oklch(0.18 0.016 270)"
                            : "linear-gradient(135deg, oklch(0.6 0.22 258) 0%, oklch(0.62 0.26 300) 100%)",
                          boxShadow: isPending
                            ? "none"
                            : "0 0 20px oklch(0.6 0.22 258 / 0.35), 0 0 40px oklch(0.62 0.26 300 / 0.2)",
                        }}
                        data-ocid="contact-submit-btn"
                      >
                        {isPending ? (
                          <span className="flex items-center gap-2 justify-center">
                            <motion.span
                              className="w-4 h-4 rounded-full border-2 border-muted-foreground/30 border-t-foreground/70 inline-block"
                              animate={{ rotate: 360 }}
                              transition={{
                                duration: 0.8,
                                repeat: Number.POSITIVE_INFINITY,
                                ease: "linear",
                              }}
                            />
                            Sending…
                          </span>
                        ) : (
                          "Send Message"
                        )}
                      </Button>
                    </motion.div>
                  </AnimatedField>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </section>
    </Layout>
  );
}
