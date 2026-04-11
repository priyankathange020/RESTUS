import { G as animateVisualElement, H as setTarget, u as useConstant, k as useIsomorphicLayoutEffect, o as jsxRuntimeExports, j as reactExports, I as useSubmitContact, q as motion, A as AnimatePresence } from "./index-CuOJWkYC.js";
import { L as Layout } from "./Layout-DgD1Qvx-.js";
import { c as cn, b as createSlot, B as Button } from "./button-Bh3hH50S.js";
function stopAnimation(visualElement) {
  visualElement.values.forEach((value) => value.stop());
}
function setVariants(visualElement, variantLabels) {
  const reversedLabels = [...variantLabels].reverse();
  reversedLabels.forEach((key) => {
    const variant = visualElement.getVariant(key);
    variant && setTarget(visualElement, variant);
    if (visualElement.variantChildren) {
      visualElement.variantChildren.forEach((child) => {
        setVariants(child, variantLabels);
      });
    }
  });
}
function setValues(visualElement, definition) {
  if (Array.isArray(definition)) {
    return setVariants(visualElement, definition);
  } else if (typeof definition === "string") {
    return setVariants(visualElement, [definition]);
  } else {
    setTarget(visualElement, definition);
  }
}
function animationControls() {
  const subscribers = /* @__PURE__ */ new Set();
  const controls = {
    subscribe(visualElement) {
      subscribers.add(visualElement);
      return () => void subscribers.delete(visualElement);
    },
    start(definition, transitionOverride) {
      const animations = [];
      subscribers.forEach((visualElement) => {
        animations.push(animateVisualElement(visualElement, definition, {
          transitionOverride
        }));
      });
      return Promise.all(animations);
    },
    set(definition) {
      return subscribers.forEach((visualElement) => {
        setValues(visualElement, definition);
      });
    },
    stop() {
      subscribers.forEach((visualElement) => {
        stopAnimation(visualElement);
      });
    },
    mount() {
      return () => {
        controls.stop();
      };
    }
  };
  return controls;
}
function useAnimationControls() {
  const controls = useConstant(animationControls);
  useIsomorphicLayoutEffect(controls.mount, []);
  return controls;
}
const useAnimation = useAnimationControls;
function Input({ className, type, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "input",
    {
      type,
      "data-slot": "input",
      className: cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      ),
      ...props
    }
  );
}
var NODES = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
];
var Primitive = NODES.reduce((primitive, node) => {
  const Slot = createSlot(`Primitive.${node}`);
  const Node = reactExports.forwardRef((props, forwardedRef) => {
    const { asChild, ...primitiveProps } = props;
    const Comp = asChild ? Slot : node;
    if (typeof window !== "undefined") {
      window[Symbol.for("radix-ui")] = true;
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Comp, { ...primitiveProps, ref: forwardedRef });
  });
  Node.displayName = `Primitive.${node}`;
  return { ...primitive, [node]: Node };
}, {});
var NAME = "Label";
var Label$1 = reactExports.forwardRef((props, forwardedRef) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.label,
    {
      ...props,
      ref: forwardedRef,
      onMouseDown: (event) => {
        var _a;
        const target = event.target;
        if (target.closest("button, input, select, textarea")) return;
        (_a = props.onMouseDown) == null ? void 0 : _a.call(props, event);
        if (!event.defaultPrevented && event.detail > 1) event.preventDefault();
      }
    }
  );
});
Label$1.displayName = NAME;
var Root = Label$1;
function Label({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "label",
      className: cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      ),
      ...props
    }
  );
}
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
function AnimatedCheckmark() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center justify-center w-20 h-20 mx-auto mb-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        className: "absolute inset-0 rounded-full",
        style: {
          background: "radial-gradient(circle, oklch(0.62 0.26 300 / 0.3) 0%, transparent 70%)"
        },
        initial: { scale: 0, opacity: 0 },
        animate: { scale: 1.4, opacity: 1 },
        transition: { delay: 0.2, duration: 0.6, ease: "easeOut" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        className: "absolute inset-0 rounded-full border-2",
        style: { borderColor: "oklch(0.62 0.26 300 / 0.8)" },
        initial: { scale: 0 },
        animate: { scale: 1 },
        transition: {
          delay: 0.1,
          duration: 0.4,
          type: "spring",
          stiffness: 200
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "svg",
      {
        viewBox: "0 0 40 40",
        fill: "none",
        className: "w-10 h-10 relative z-10",
        "aria-hidden": "true",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.path,
          {
            d: "M10 21 L17 28 L30 13",
            stroke: "oklch(0.62 0.26 300)",
            strokeWidth: "3",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            initial: { pathLength: 0, opacity: 0 },
            animate: { pathLength: 1, opacity: 1 },
            transition: { delay: 0.4, duration: 0.5, ease: "easeOut" }
          }
        )
      }
    )
  ] });
}
function AnimatedField({ index, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 18 },
      animate: { opacity: 1, y: 0 },
      transition: {
        delay: 0.15 + index * 0.1,
        duration: 0.45,
        ease: "easeOut"
      },
      children
    }
  );
}
function NeonInput({ hasError, className = "", ...props }) {
  const [focused, setFocused] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      animate: focused ? {
        boxShadow: "0 0 0 1px oklch(0.6 0.22 258 / 0.6), 0 0 16px oklch(0.6 0.22 258 / 0.25)"
      } : hasError ? {
        boxShadow: "0 0 0 1px oklch(0.58 0.24 22 / 0.7), 0 0 12px oklch(0.58 0.24 22 / 0.2)"
      } : { boxShadow: "0 0 0 1px oklch(0.18 0.016 270)" },
      transition: { duration: 0.2 },
      className: "rounded-md",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          ...props,
          onFocus: (e) => {
            var _a;
            setFocused(true);
            (_a = props.onFocus) == null ? void 0 : _a.call(props, e);
          },
          onBlur: (e) => {
            var _a;
            setFocused(false);
            (_a = props.onBlur) == null ? void 0 : _a.call(props, e);
          },
          className: `bg-secondary border-transparent focus:border-transparent focus-visible:ring-0 focus-visible:ring-offset-0 ${className}`
        }
      )
    }
  );
}
function NeonTextarea({
  hasError,
  className = "",
  ...props
}) {
  const [focused, setFocused] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      animate: focused ? {
        boxShadow: "0 0 0 1px oklch(0.6 0.22 258 / 0.6), 0 0 16px oklch(0.6 0.22 258 / 0.25)"
      } : hasError ? {
        boxShadow: "0 0 0 1px oklch(0.58 0.24 22 / 0.7), 0 0 12px oklch(0.58 0.24 22 / 0.2)"
      } : { boxShadow: "0 0 0 1px oklch(0.18 0.016 270)" },
      transition: { duration: 0.2 },
      className: "rounded-md",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Textarea,
        {
          ...props,
          onFocus: (e) => {
            var _a;
            setFocused(true);
            (_a = props.onFocus) == null ? void 0 : _a.call(props, e);
          },
          onBlur: (e) => {
            var _a;
            setFocused(false);
            (_a = props.onBlur) == null ? void 0 : _a.call(props, e);
          },
          className: `bg-secondary border-transparent focus:border-transparent focus-visible:ring-0 focus-visible:ring-offset-0 resize-none ${className}`
        }
      )
    }
  );
}
const initialForm = { name: "", email: "", message: "" };
function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Name is required.";
  if (!form.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!form.message.trim()) errors.message = "Message is required.";
  return errors;
}
function ContactPage() {
  const [form, setForm] = reactExports.useState(initialForm);
  const [errors, setErrors] = reactExports.useState({});
  const [touched, setTouched] = reactExports.useState({});
  const shakeControls = useAnimation();
  const submitContact = useSubmitContact();
  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const e = validate({ ...form, [field]: value });
      setErrors((prev) => ({ ...prev, [field]: e[field] }));
    }
  }
  function handleBlur(field) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const e = validate(form);
    setErrors((prev) => ({ ...prev, [field]: e[field] }));
  }
  async function handleSubmit(e) {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      await shakeControls.start({
        x: [0, -10, 10, -8, 8, -4, 4, 0],
        transition: { duration: 0.5, ease: "easeInOut" }
      });
      return;
    }
    submitContact.mutate(form);
  }
  const isSuccess = submitContact.isSuccess;
  const isError = submitContact.isError;
  const isPending = submitContact.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 pointer-events-none overflow-hidden -z-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10",
          style: { background: "oklch(0.6 0.22 258)" }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-10",
          style: { background: "oklch(0.62 0.26 300)" }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-grid opacity-40" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        className: "w-full max-w-lg",
        initial: { opacity: 0, y: 32 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.55, ease: "easeOut" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "text-center mb-10",
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.08, duration: 0.45 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl font-display font-bold gradient-text mb-3", children: "Get in Touch" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-base", children: "Have questions? We're here to help." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              animate: shakeControls,
              className: "bg-card rounded-2xl p-8 neon-border",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: isSuccess ? (
                /* ── Success state ── */
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    className: "text-center py-8",
                    initial: { opacity: 0, scale: 0.88 },
                    animate: { opacity: 1, scale: 1 },
                    exit: { opacity: 0, scale: 0.92 },
                    transition: { duration: 0.4, type: "spring", stiffness: 180 },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedCheckmark, {}),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.h2,
                        {
                          className: "text-2xl font-display font-bold gradient-text mb-2",
                          initial: { opacity: 0, y: 10 },
                          animate: { opacity: 1, y: 0 },
                          transition: { delay: 0.6, duration: 0.4 },
                          children: "Message Sent!"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.p,
                        {
                          className: "text-muted-foreground",
                          initial: { opacity: 0 },
                          animate: { opacity: 1 },
                          transition: { delay: 0.75, duration: 0.35 },
                          children: "Thank you! We'll get back to you soon."
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.div,
                        {
                          initial: { opacity: 0, y: 8 },
                          animate: { opacity: 1, y: 0 },
                          transition: { delay: 0.9, duration: 0.35 },
                          className: "mt-6",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Button,
                            {
                              variant: "outline",
                              className: "border-primary/40 text-primary hover:bg-primary/10",
                              onClick: () => {
                                submitContact.reset();
                                setForm(initialForm);
                                setTouched({});
                                setErrors({});
                              },
                              "data-ocid": "contact-send-another",
                              children: "Send Another Message"
                            }
                          )
                        }
                      )
                    ]
                  },
                  "success"
                )
              ) : (
                /* ── Form state ── */
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.form,
                  {
                    onSubmit: handleSubmit,
                    className: "space-y-5",
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    exit: { opacity: 0 },
                    transition: { duration: 0.25 },
                    noValidate: true,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedField, { index: 0, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Label,
                          {
                            htmlFor: "contact-name",
                            className: "text-foreground/80 text-sm font-medium",
                            children: "Name"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          NeonInput,
                          {
                            id: "contact-name",
                            type: "text",
                            placeholder: "Your full name",
                            value: form.name,
                            onChange: (e) => handleChange("name", e.target.value),
                            onBlur: () => handleBlur("name"),
                            hasError: !!errors.name,
                            "aria-invalid": !!errors.name,
                            "aria-describedby": errors.name ? "contact-name-error" : void 0,
                            "data-ocid": "contact-name-input",
                            autoComplete: "name"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          motion.p,
                          {
                            id: "contact-name-error",
                            className: "text-destructive text-xs",
                            initial: { opacity: 0, height: 0 },
                            animate: { opacity: 1, height: "auto" },
                            exit: { opacity: 0, height: 0 },
                            transition: { duration: 0.2 },
                            role: "alert",
                            children: errors.name
                          }
                        ) })
                      ] }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedField, { index: 1, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Label,
                          {
                            htmlFor: "contact-email",
                            className: "text-foreground/80 text-sm font-medium",
                            children: "Email"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          NeonInput,
                          {
                            id: "contact-email",
                            type: "email",
                            placeholder: "you@example.com",
                            value: form.email,
                            onChange: (e) => handleChange("email", e.target.value),
                            onBlur: () => handleBlur("email"),
                            hasError: !!errors.email,
                            "aria-invalid": !!errors.email,
                            "aria-describedby": errors.email ? "contact-email-error" : void 0,
                            "data-ocid": "contact-email-input",
                            autoComplete: "email"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          motion.p,
                          {
                            id: "contact-email-error",
                            className: "text-destructive text-xs",
                            initial: { opacity: 0, height: 0 },
                            animate: { opacity: 1, height: "auto" },
                            exit: { opacity: 0, height: 0 },
                            transition: { duration: 0.2 },
                            role: "alert",
                            children: errors.email
                          }
                        ) })
                      ] }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedField, { index: 2, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Label,
                          {
                            htmlFor: "contact-message",
                            className: "text-foreground/80 text-sm font-medium",
                            children: "Message"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          NeonTextarea,
                          {
                            id: "contact-message",
                            placeholder: "How can we help you?",
                            rows: 5,
                            value: form.message,
                            onChange: (e) => handleChange("message", e.target.value),
                            onBlur: () => handleBlur("message"),
                            hasError: !!errors.message,
                            "aria-invalid": !!errors.message,
                            "aria-describedby": errors.message ? "contact-message-error" : void 0,
                            "data-ocid": "contact-message-input"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: errors.message && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          motion.p,
                          {
                            id: "contact-message-error",
                            className: "text-destructive text-xs",
                            initial: { opacity: 0, height: 0 },
                            animate: { opacity: 1, height: "auto" },
                            exit: { opacity: 0, height: 0 },
                            transition: { duration: 0.2 },
                            role: "alert",
                            children: errors.message
                          }
                        ) })
                      ] }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.p,
                        {
                          className: "text-destructive text-sm text-center rounded-lg py-2 px-3 bg-destructive/10 border border-destructive/30",
                          initial: { opacity: 0, y: -6 },
                          animate: { opacity: 1, y: 0 },
                          exit: { opacity: 0, y: -6 },
                          transition: { duration: 0.25 },
                          role: "alert",
                          children: "Something went wrong. Please try again."
                        }
                      ) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedField, { index: 3, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.div,
                        {
                          whileHover: { scale: isPending ? 1 : 1.02 },
                          whileTap: { scale: isPending ? 1 : 0.97 },
                          transition: { duration: 0.15 },
                          className: "pt-1",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Button,
                            {
                              type: "submit",
                              disabled: isPending,
                              className: "w-full h-11 font-semibold text-sm border-0 text-primary-foreground transition-smooth",
                              style: {
                                background: isPending ? "oklch(0.18 0.016 270)" : "linear-gradient(135deg, oklch(0.6 0.22 258) 0%, oklch(0.62 0.26 300) 100%)",
                                boxShadow: isPending ? "none" : "0 0 20px oklch(0.6 0.22 258 / 0.35), 0 0 40px oklch(0.62 0.26 300 / 0.2)"
                              },
                              "data-ocid": "contact-submit-btn",
                              children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2 justify-center", children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  motion.span,
                                  {
                                    className: "w-4 h-4 rounded-full border-2 border-muted-foreground/30 border-t-foreground/70 inline-block",
                                    animate: { rotate: 360 },
                                    transition: {
                                      duration: 0.8,
                                      repeat: Number.POSITIVE_INFINITY,
                                      ease: "linear"
                                    }
                                  }
                                ),
                                "Sending…"
                              ] }) : "Send Message"
                            }
                          )
                        }
                      ) })
                    ]
                  },
                  "form"
                )
              ) })
            }
          )
        ]
      }
    ) })
  ] });
}
export {
  ContactPage as default
};
