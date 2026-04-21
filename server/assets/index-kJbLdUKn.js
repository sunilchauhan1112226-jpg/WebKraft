import { T as jsxRuntimeExports, r as reactExports } from "./worker-entry-aCPIAj6-.js";
import { m as motion } from "./proxy-EEcj2jpd.js";
import "node:events";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const services = [{
  n: "01",
  title: "Website Development",
  desc: "Custom-built, responsive websites that elevate your brand and drive results."
}, {
  n: "02",
  title: "Brand Identity",
  desc: "Strategic branding that makes your business memorable and market-ready."
}, {
  n: "03",
  title: "Digital Growth",
  desc: "Data-driven strategies to scale your business in the digital landscape."
}, {
  n: "04",
  title: "Mobile-First Design",
  desc: "Seamless experiences optimized for every device and screen size."
}, {
  n: "05",
  title: "SEO Optimization",
  desc: "Get discovered by your ideal customers with strategic search optimization."
}, {
  n: "06",
  title: "Security & Maintenance",
  desc: "Enterprise-grade security and ongoing support to keep you running smoothly."
}];
const work = [{
  tag: "E-Commerce & Branding",
  title: "Restaurant Chain",
  desc: "Complete digital transformation with online ordering system",
  metric: "300% increase in online orders"
}, {
  tag: "Website & SEO",
  title: "Local Retailer",
  desc: "Modern storefront with local SEO optimization",
  metric: "5x growth in local visibility"
}, {
  tag: "Web App & Booking",
  title: "Service Provider",
  desc: "Custom booking platform with automated scheduling",
  metric: "200+ bookings per month"
}, {
  tag: "Brand Identity & Web",
  title: "Healthcare Clinic",
  desc: "Premium website with patient portal integration",
  metric: "50% more appointments"
}];
const values = [{
  title: "Precision",
  desc: "Every pixel, every interaction crafted with meticulous attention."
}, {
  title: "Partnership",
  desc: "Your success is our mission. We grow when you grow."
}, {
  title: "Speed",
  desc: "Fast execution without compromising on quality or innovation."
}, {
  title: "Excellence",
  desc: "World-class results that compete on a global scale."
}];
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 24
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};
const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1
    }
  }
};
function Reveal({
  children,
  className,
  delay = 0
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { variants: fadeUp, initial: "hidden", whileInView: "show", viewport: {
    once: true,
    margin: "-80px"
  }, transition: {
    duration: 0.7,
    ease: [0.22, 1, 0.36, 1],
    delay
  }, className, children });
}
function Nav() {
  const [open, setOpen] = reactExports.useState(false);
  const links = [{
    href: "#services",
    label: "Services"
  }, {
    href: "#work",
    label: "Work"
  }, {
    href: "#pricing",
    label: "Pricing"
  }, {
    href: "#about",
    label: "About"
  }, {
    href: "#contact",
    label: "Contact"
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/60 border-b border-border/40", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x flex items-center justify-between h-16 md:h-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#top", className: "flex items-center", onClick: () => setOpen(false), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs md:text-sm font-semibold tracking-[0.2em] uppercase", children: [
        "WebKraft ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-brand-muted font-light", children: "Nepal" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden md:flex items-center gap-10 text-sm text-brand-muted", children: links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: l.href, className: "hover:text-foreground transition-colors", children: l.label }, l.href)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { "aria-label": "Toggle menu", "aria-expanded": open, className: "md:hidden flex flex-col gap-1.5 p-2", onClick: () => setOpen((v) => !v), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `h-px w-5 bg-foreground transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `h-px w-5 bg-foreground transition-opacity ${open ? "opacity-0" : ""}` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `h-px w-5 bg-foreground transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}` })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: false, animate: {
      height: open ? "auto" : 0,
      opacity: open ? 1 : 0
    }, transition: {
      duration: 0.3,
      ease: [0.22, 1, 0.36, 1]
    }, className: "md:hidden overflow-hidden border-t border-border/40 bg-background/95", children: /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "container-x flex flex-col py-4 gap-1", children: links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: l.href, onClick: () => setOpen(false), className: "py-3 text-base text-brand-muted hover:text-foreground transition-colors", children: l.label }, l.href)) }) })
  ] });
}
function Scene3D() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "aria-hidden": true, className: "pointer-events-none absolute inset-0 -z-10 overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "absolute top-[10%] left-[8%] h-56 w-56 md:h-80 md:w-80 rounded-full blur-3xl opacity-40", style: {
      background: "radial-gradient(circle at 30% 30%, oklch(0.75 0.18 280), transparent 70%)"
    }, animate: {
      y: [0, -30, 0],
      x: [0, 20, 0]
    }, transition: {
      duration: 12,
      repeat: Infinity,
      ease: "easeInOut"
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "absolute bottom-[12%] right-[6%] h-64 w-64 md:h-96 md:w-96 rounded-full blur-3xl opacity-40", style: {
      background: "radial-gradient(circle at 70% 70%, oklch(0.72 0.17 30), transparent 70%)"
    }, animate: {
      y: [0, 25, 0],
      x: [0, -15, 0]
    }, transition: {
      duration: 14,
      repeat: Infinity,
      ease: "easeInOut"
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "absolute top-[40%] right-[20%] h-40 w-40 md:h-56 md:w-56 rounded-full blur-2xl opacity-30", style: {
      background: "radial-gradient(circle, oklch(0.78 0.15 200), transparent 70%)"
    }, animate: {
      y: [0, -20, 0],
      scale: [1, 1.1, 1]
    }, transition: {
      duration: 10,
      repeat: Infinity,
      ease: "easeInOut"
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-[18%] right-[8%] md:right-[14%] hidden sm:block", style: {
      perspective: 800
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "relative h-20 w-20 md:h-28 md:w-28", style: {
      transformStyle: "preserve-3d"
    }, animate: {
      rotateX: 360,
      rotateY: 360
    }, transition: {
      duration: 18,
      repeat: Infinity,
      ease: "linear"
    }, children: ["translateZ(56px)", "translateZ(-56px) rotateY(180deg)", "rotateY(90deg) translateZ(56px)", "rotateY(-90deg) translateZ(56px)", "rotateX(90deg) translateZ(56px)", "rotateX(-90deg) translateZ(56px)"].map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 border border-foreground/30 rounded-md", style: {
      transform: t,
      background: "linear-gradient(135deg, oklch(0.3 0 0 / 0.2), oklch(0.5 0 0 / 0.05))"
    } }, i)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-[20%] left-[6%] md:left-[12%] hidden sm:block", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.svg, { width: "140", height: "140", viewBox: "0 0 200 200", className: "md:w-[180px] md:h-[180px]", animate: {
      rotate: 360
    }, transition: {
      duration: 24,
      repeat: Infinity,
      ease: "linear"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "ringGrad", x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: "oklch(0.85 0.15 280)", stopOpacity: "0.8" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: "oklch(0.7 0.15 30)", stopOpacity: "0.4" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "100", cy: "100", rx: "80", ry: "30", fill: "none", stroke: "url(#ringGrad)", strokeWidth: "1.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "100", cy: "100", rx: "80", ry: "30", fill: "none", stroke: "url(#ringGrad)", strokeWidth: "1.5", transform: "rotate(60 100 100)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "100", cy: "100", rx: "80", ry: "30", fill: "none", stroke: "url(#ringGrad)", strokeWidth: "1.5", transform: "rotate(120 100 100)" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 opacity-[0.04]", style: {
      backgroundImage: "linear-gradient(oklch(1 0 0) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0) 1px, transparent 1px)",
      backgroundSize: "60px 60px",
      maskImage: "radial-gradient(ellipse at center, black 40%, transparent 75%)"
    } })
  ] });
}
function Hero() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "top", className: "relative min-h-[100svh] flex items-center pt-24 pb-16 overflow-hidden grain", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Scene3D, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
      opacity: 0
    }, animate: {
      opacity: 0.6
    }, transition: {
      duration: 1.2
    }, className: "absolute inset-0 -z-10", style: {
      background: "radial-gradient(ellipse 80% 60% at 50% 30%, oklch(0.18 0 0) 0%, transparent 70%)"
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container-x w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { variants: stagger, initial: "hidden", animate: "show", className: "text-center space-y-8 md:space-y-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { variants: fadeUp, className: "inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border/60 text-[10px] md:text-xs tracking-widest uppercase text-brand-muted", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-foreground animate-pulse" }),
        "A Digital Studio in Nepal"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.h1, { variants: fadeUp, className: "heading-display text-[clamp(2.5rem,10vw,9rem)] text-balance", children: [
        "We Digitalize",
        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-brand-muted", children: "Local Businesses" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.p, { variants: fadeUp, className: "max-w-2xl mx-auto text-base md:text-xl text-brand-muted leading-relaxed px-2", children: "Transforming traditional businesses into digital powerhouses with premium websites and strategic digital solutions." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { variants: fadeUp, className: "flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2 md:pt-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#contact", className: "group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-3.5 md:px-8 md:py-4 rounded-full bg-foreground text-background font-medium hover:bg-foreground/90 transition-all", children: [
          "Get Started",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "transition-transform group-hover:translate-x-1", children: "→" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#work", className: "w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-3.5 md:px-8 md:py-4 rounded-full border border-border hover:border-foreground/50 transition-colors", children: "View Our Work" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { variants: stagger, className: "grid grid-cols-3 gap-4 md:gap-8 pt-16 md:pt-24 max-w-3xl mx-auto", children: [{
        v: "0",
        l: "Projects Delivered"
      }, {
        v: "0%",
        l: "Client Satisfaction"
      }, {
        v: "24/7",
        l: "Support Available"
      }].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { variants: fadeUp, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl sm:text-4xl md:text-6xl font-semibold tracking-tight", children: s.v }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-[10px] sm:text-xs md:text-sm uppercase tracking-widest text-brand-muted", children: s.l })
      ] }, s.l)) })
    ] }) })
  ] });
}
function Services() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "services", className: "py-20 md:py-32 border-t border-border/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 mb-12 md:mb-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Reveal, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] md:text-xs uppercase tracking-[0.3em] text-brand-muted mb-3 md:mb-4", children: "— Services" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "heading-display text-4xl sm:text-5xl md:text-7xl max-w-2xl text-balance", children: "End-to-end digital solutions." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.1, children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-brand-muted max-w-md text-sm md:text-base", children: "Designed to transform your business presence and accelerate growth across every digital touchpoint." }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { variants: stagger, initial: "hidden", whileInView: "show", viewport: {
      once: true,
      margin: "-80px"
    }, className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border/60 border border-border/60 rounded-3xl overflow-hidden", children: services.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { variants: fadeUp, whileHover: {
      y: -4
    }, transition: {
      type: "spring",
      stiffness: 300,
      damping: 24
    }, className: "group relative bg-background p-7 md:p-10 hover:bg-card transition-colors min-h-[220px] md:min-h-[280px] flex flex-col justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] md:text-xs text-brand-muted tracking-widest", children: s.n }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl md:text-2xl font-medium mb-2 md:mb-3", children: s.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm md:text-base text-brand-muted leading-relaxed", children: s.desc })
      ] })
    ] }, s.n)) })
  ] }) });
}
function Work() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "work", className: "py-20 md:py-32 border-t border-border/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-12 md:mb-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] md:text-xs uppercase tracking-[0.3em] text-brand-muted mb-3 md:mb-4", children: "— Featured Work" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "heading-display text-4xl sm:text-5xl md:text-7xl max-w-3xl text-balance", children: "Real results for real businesses." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { variants: stagger, initial: "hidden", whileInView: "show", viewport: {
      once: true,
      margin: "-80px"
    }, className: "grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6", children: work.map((w) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.article, { variants: fadeUp, whileHover: {
      y: -6
    }, transition: {
      type: "spring",
      stiffness: 280,
      damping: 22
    }, className: "group relative rounded-3xl border border-border/60 bg-card overflow-hidden hover:border-foreground/40 transition-all", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "aspect-[16/10] relative overflow-hidden", style: {
        background: "linear-gradient(135deg, oklch(0.14 0 0) 0%, oklch(0.08 0 0) 50%, oklch(0.18 0 0) 100%)"
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl sm:text-7xl md:text-8xl font-semibold tracking-tight text-foreground/10 group-hover:text-foreground/20 transition-colors", children: w.title.split(" ")[0] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-4 left-4 md:top-6 md:left-6 text-[10px] md:text-xs uppercase tracking-widest text-brand-muted px-3 py-1 rounded-full border border-border bg-background/40 backdrop-blur", children: w.tag })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 md:p-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl md:text-2xl font-medium", children: w.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm md:text-base text-brand-muted mt-2", children: w.desc }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 md:mt-6 pt-5 md:pt-6 border-t border-border/60 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs md:text-sm font-medium", children: w.metric }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-brand-muted group-hover:text-foreground group-hover:translate-x-1 transition-all", children: "→" })
        ] })
      ] })
    ] }, w.title)) })
  ] }) });
}
function About() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "about", className: "py-20 md:py-32 border-t border-border/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Reveal, { className: "lg:col-span-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] md:text-xs uppercase tracking-[0.3em] text-brand-muted mb-3 md:mb-4", children: "— About Us" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "heading-display text-4xl sm:text-5xl md:text-6xl text-balance", children: "A studio built for ambitious local brands." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { className: "lg:col-span-7", delay: 0.1, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 md:space-y-6 text-base md:text-lg text-brand-muted leading-relaxed", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "WebKraft Nepal" }),
        " is a premium digital agency dedicated to bringing local businesses into the modern digital era. We combine strategic thinking, cutting-edge technology, and world-class design to create digital experiences that drive real business results."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Our mission is simple: empower local businesses with the same digital sophistication that global brands enjoy. From your first website to complete digital transformation, we're your partner in growth." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { variants: stagger, initial: "hidden", whileInView: "show", viewport: {
        once: true
      }, className: "grid grid-cols-1 sm:grid-cols-2 gap-px bg-border/60 mt-8 md:mt-12 border border-border/60 rounded-2xl overflow-hidden", children: values.map((v) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { variants: fadeUp, className: "bg-background p-6 md:p-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-lg md:text-xl font-medium text-foreground mb-2", children: v.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: v.desc })
      ] }, v.title)) })
    ] }) })
  ] }) });
}
const plans = [{
  name: "WebKraft Basic",
  tag: "Get online fast",
  oldPrice: "NRs. 10,000",
  price: "NRs. 4,999",
  discount: "50% OFF",
  features: ["1-page website", "Logo design", "Mobile-friendly layout", "Basic contact form"],
  excluded: ["Custom domain"],
  cta: "Choose Basic",
  featured: false
}, {
  name: "WebKraft Prime",
  tag: "Grow your brand",
  oldPrice: "NRs. 30,000",
  price: "NRs. 14,999",
  discount: "50% OFF",
  features: ["Multi-page site website", "Logo & Branding", "Custom domain included", "SEO setup", "Priority support"],
  excluded: [],
  cta: "Choose Pro",
  featured: true
}];
function Pricing() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "pricing", className: "py-20 md:py-32 border-t border-border/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12 md:mb-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] md:text-xs uppercase tracking-[0.3em] text-brand-muted mb-3 md:mb-4", children: "— Pricing" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "heading-display text-4xl sm:text-5xl md:text-7xl text-balance", children: [
        "Simple plans. ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-brand-muted italic font-light", children: "Big results." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 md:mt-6 max-w-xl mx-auto text-sm md:text-base text-brand-muted", children: "Launch promo — 50% off both plans for a limited time." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { variants: stagger, initial: "hidden", whileInView: "show", viewport: {
      once: true,
      margin: "-80px"
    }, className: "grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 max-w-4xl mx-auto", children: plans.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { variants: fadeUp, whileHover: {
      y: -6
    }, transition: {
      type: "spring",
      stiffness: 280,
      damping: 22
    }, className: `relative rounded-3xl border p-7 md:p-10 flex flex-col ${p.featured ? "border-foreground/60 bg-card shadow-[0_0_60px_-20px_oklch(0.5_0_0)]" : "border-border/60 bg-card/40"}`, children: [
      p.featured && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-foreground text-background text-[10px] uppercase tracking-widest font-medium", children: "Most Popular" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-2xl md:text-3xl font-medium", children: p.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] md:text-xs uppercase tracking-widest text-brand-muted", children: p.tag })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex items-end gap-3 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl md:text-5xl font-semibold tracking-tight", children: p.price }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base md:text-lg text-brand-muted line-through", children: p.oldPrice }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] md:text-xs uppercase tracking-widest px-2 py-1 rounded-full border border-border bg-background/40", children: p.discount })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "mt-7 md:mt-8 space-y-3 text-sm md:text-base flex-1", children: [
        p.features.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1 h-1.5 w-1.5 rounded-full bg-foreground shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: f })
        ] }, f)),
        p.excluded.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3 text-brand-muted line-through", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1 h-1.5 w-1.5 rounded-full bg-brand-muted shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: f })
        ] }, f))
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => {
        const planValue = `${p.name} — ${p.price}`;
        window.dispatchEvent(new CustomEvent("wk:select-plan", {
          detail: {
            plan: planValue
          }
        }));
        document.getElementById("contact")?.scrollIntoView({
          behavior: "smooth"
        });
      }, className: `mt-8 md:mt-10 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-medium transition-all ${p.featured ? "bg-foreground text-background hover:bg-foreground/90" : "border border-border hover:border-foreground/50"}`, children: [
        p.cta,
        " →"
      ] })
    ] }, p.name)) })
  ] }) });
}
function ContactForm() {
  const [status, setStatus] = reactExports.useState("idle");
  const [errorMsg, setErrorMsg] = reactExports.useState("");
  const [form, setForm] = reactExports.useState({
    name: "",
    email: "",
    message: "",
    plan: "General Inquiry"
  });
  reactExports.useEffect(() => {
    const handler = (e) => {
      const detail = e.detail;
      if (!detail?.plan) return;
      setForm((f) => ({
        ...f,
        plan: detail.plan,
        message: f.message ? f.message : `Hi! I'd like to subscribe to the ${detail.plan} plan. Please get back to me with the next steps.`
      }));
    };
    window.addEventListener("wk:select-plan", handler);
    return () => window.removeEventListener("wk:select-plan", handler);
  }, []);
  async function onSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      const payload = {
        name: form.name,
        email: form.email,
        message: `[Plan: ${form.plan}]

${form.message}`
      };
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data?.error || "Failed to send message. Please try again.");
        return;
      }
      setStatus("success");
      setForm({
        name: "",
        email: "",
        message: "",
        plan: "General Inquiry"
      });
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.form, { onSubmit, initial: {
    opacity: 0,
    y: 20
  }, whileInView: {
    opacity: 1,
    y: 0
  }, viewport: {
    once: true,
    margin: "-80px"
  }, transition: {
    duration: 0.7,
    ease: [0.22, 1, 0.36, 1]
  }, className: "mt-12 md:mt-16 max-w-xl mx-auto text-left rounded-3xl border border-border/60 bg-card p-6 md:p-8 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "name", className: "text-xs uppercase tracking-widest text-brand-muted", children: "Name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "name", required: true, maxLength: 100, value: form.name, onChange: (e) => setForm({
          ...form,
          name: e.target.value
        }), className: "bg-background border border-border rounded-xl px-4 py-3 text-sm md:text-base focus:outline-none focus:border-foreground/60 transition-colors", placeholder: "Your name" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "email", className: "text-xs uppercase tracking-widest text-brand-muted", children: "Email" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "email", type: "email", required: true, maxLength: 255, value: form.email, onChange: (e) => setForm({
          ...form,
          email: e.target.value
        }), className: "bg-background border border-border rounded-xl px-4 py-3 text-sm md:text-base focus:outline-none focus:border-foreground/60 transition-colors", placeholder: "you@example.com" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "plan", className: "text-xs uppercase tracking-widest text-brand-muted", children: "Interested Plan" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { id: "plan", value: form.plan, onChange: (e) => setForm({
        ...form,
        plan: e.target.value
      }), className: "bg-background border border-border rounded-xl px-4 py-3 text-sm md:text-base focus:outline-none focus:border-foreground/60 transition-colors", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "General Inquiry", children: "General Inquiry" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Basic — NRs. 1,000", children: "WebKraft Basic — NRs. 4,999 (50% off)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Pro — NRs. 3,000", children: "WebKraft Prime — NRs. 14,999 (50% off)" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "message", className: "text-xs uppercase tracking-widest text-brand-muted", children: "Message" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { id: "message", required: true, maxLength: 2e3, rows: 5, value: form.message, onChange: (e) => setForm({
        ...form,
        message: e.target.value
      }), className: "bg-background border border-border rounded-xl px-4 py-3 text-sm md:text-base focus:outline-none focus:border-foreground/60 transition-colors resize-none", placeholder: "Tell us about your project..." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(motion.button, { whileTap: {
      scale: 0.98
    }, disabled: status === "loading", type: "submit", className: "w-full inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-full bg-foreground text-background font-medium hover:bg-foreground/90 transition-all disabled:opacity-60 disabled:cursor-not-allowed", children: status === "loading" ? "Sending..." : "Send Message →" }),
    status === "success" && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.p, { initial: {
      opacity: 0,
      y: 6
    }, animate: {
      opacity: 1,
      y: 0
    }, className: "text-sm text-center text-foreground", children: "✓ Thanks! Your message was sent. We'll get back to you soon." }),
    status === "error" && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.p, { initial: {
      opacity: 0,
      y: 6
    }, animate: {
      opacity: 1,
      y: 0
    }, className: "text-sm text-center text-destructive", children: errorMsg })
  ] });
}
function Contact() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "contact", className: "py-20 md:py-32 border-t border-border/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Reveal, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] md:text-xs uppercase tracking-[0.3em] text-brand-muted mb-4 md:mb-6", children: "— Contact" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "heading-display text-5xl sm:text-6xl md:text-8xl text-balance", children: [
        "Ready to go ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-brand-muted italic font-light", children: "digital?" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 md:mt-8 max-w-2xl mx-auto text-base md:text-lg text-brand-muted px-2", children: "Let's build something exceptional together. Send us a message and we'll get back to you shortly." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ContactForm, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 0.1, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16 md:mt-24 grid grid-cols-1 sm:grid-cols-3 gap-px bg-border/60 border border-border/60 rounded-2xl overflow-hidden text-left", children: [{
      l: "Email",
      v: "sunilchauhan1112226@gmail.com",
      h: "mailto:sunilchauhan1112226@gmail.com"
    }, {
      l: "Phone",
      v: "+977 9700319394",
      h: "tel:+9779700319394"
    }, {
      l: "Location",
      v: "Tarahara, Itahari, Nepal",
      h: "#"
    }].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: c.h, className: "bg-background p-6 md:p-8 hover:bg-card transition-colors block", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] md:text-xs uppercase tracking-widest text-brand-muted mb-2", children: c.l }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm md:text-lg font-medium break-words", children: c.v })
    ] }, c.l)) }) })
  ] }) });
}
function Footer() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "border-t border-border/40 py-8 md:py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x flex flex-col md:flex-row items-center justify-between gap-3 md:gap-4 text-xs md:text-sm text-brand-muted text-center md:text-left", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold tracking-[0.2em] uppercase text-foreground", children: "WebKraft Nepal" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " WebKraft Nepal. All rights reserved."
    ] })
  ] }) });
}
function Index() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "min-h-screen bg-background text-foreground overflow-x-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Nav, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Hero, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Services, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Work, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(About, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Pricing, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Contact, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {})
  ] });
}
export {
  Index as component
};
