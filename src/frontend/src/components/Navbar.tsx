import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const NAV_LINKS = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT US", href: "#about" },
  { label: "CRAVING TALES", href: "#tales" },
  { label: "CRAVING COMMUNITY", href: "#community" },
  { label: "FOLLOW YOUR FEAST", href: "#feast" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { login, clear, loginStatus, identity } = useInternetIdentity();

  const isLoggedIn = loginStatus === "success" && !!identity;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = ["home", "about", "tales", "community", "feast"];
    const observers: IntersectionObserver[] = [];

    for (const id of sections) {
      const el = document.getElementById(id);
      if (!el) continue;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.3 },
      );
      observer.observe(el);
      observers.push(observer);
    }

    return () => {
      for (const o of observers) o.disconnect();
    };
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.getElementById(href.replace("#", ""));
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-white/90"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            type="button"
            data-ocid="nav.link"
            onClick={() => handleNavClick("#home")}
            className="flex items-center gap-1 font-display text-xl font-bold text-foreground hover:opacity-80 transition-opacity"
          >
            CRAVING FEVER 🔥
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <button
                  type="button"
                  key={link.href}
                  data-ocid="nav.link"
                  onClick={() => handleNavClick(link.href)}
                  className={`font-body text-xs font-semibold uppercase tracking-wide transition-all ${
                    isActive
                      ? "text-foreground border-b-2 pb-0.5"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  style={
                    isActive ? { borderColor: "oklch(0.65 0.22 340)" } : {}
                  }
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            {isLoggedIn ? (
              <button
                type="button"
                data-ocid="nav.link"
                onClick={clear}
                className="font-body text-xs font-semibold uppercase tracking-wide px-5 py-2 rounded-pill text-white transition-all hover:opacity-90"
                style={{
                  background: "oklch(0.165 0.055 264.5)",
                  outline: "2px solid oklch(0.78 0.12 210)",
                  outlineOffset: "2px",
                }}
              >
                LOG OUT
              </button>
            ) : (
              <button
                type="button"
                data-ocid="nav.link"
                onClick={login}
                disabled={loginStatus === "logging-in"}
                className="font-body text-xs font-semibold uppercase tracking-wide px-5 py-2 rounded-pill text-white transition-all hover:opacity-90 neon-glow"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.65 0.22 340), oklch(0.55 0.2 290), oklch(0.78 0.12 210))",
                }}
              >
                {loginStatus === "logging-in"
                  ? "Signing in..."
                  : "SIGN UP / LOG IN"}
              </button>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            data-ocid="nav.toggle"
            className="lg:hidden p-2"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white border-b border-border px-4 pb-4"
          >
            <div className="flex flex-col gap-3 pt-2">
              {NAV_LINKS.map((link) => (
                <button
                  type="button"
                  key={link.href}
                  data-ocid="nav.link"
                  onClick={() => handleNavClick(link.href)}
                  className="text-left font-body text-sm font-semibold uppercase tracking-wide text-foreground py-2 border-b border-border/50"
                >
                  {link.label}
                </button>
              ))}
              {isLoggedIn ? (
                <button
                  type="button"
                  data-ocid="nav.link"
                  onClick={clear}
                  className="font-body text-xs font-semibold uppercase tracking-wide px-5 py-2 rounded-pill text-white w-full"
                  style={{ background: "oklch(0.165 0.055 264.5)" }}
                >
                  LOG OUT
                </button>
              ) : (
                <button
                  type="button"
                  data-ocid="nav.link"
                  onClick={login}
                  className="font-body text-xs font-semibold uppercase tracking-wide px-5 py-2 rounded-pill text-white w-full"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.65 0.22 340), oklch(0.55 0.2 290), oklch(0.78 0.12 210))",
                  }}
                >
                  SIGN UP / LOG IN
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
