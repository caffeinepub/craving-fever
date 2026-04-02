import { motion } from "motion/react";
import { SiInstagram, SiTiktok, SiYoutube } from "react-icons/si";

const SECTIONS_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Craving Tales", href: "#tales" },
  { label: "Craving Community", href: "#community" },
  { label: "Follow Your Feast", href: "#feast" },
];

const ABOUT_LINKS = [
  { label: "Our Mission", href: "#about" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Contact Us", href: "#" },
];

export function FooterSection() {
  const handleNavClick = (href: string) => {
    if (href === "#") return;
    const el = document.getElementById(href.replace("#", ""));
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer
      className="py-16 px-4"
      style={{ background: "oklch(0.1 0.025 264.5)" }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12"
        >
          {/* Brand Column */}
          <div>
            <div className="font-display text-2xl text-white mb-3">
              CRAVING FEVER 🔥
            </div>
            <p
              className="text-sm leading-relaxed mb-4"
              style={{ color: "oklch(0.7 0.02 264)" }}
            >
              The Gen-Z destination for food knowledge, culture, and community.
              Every craving has a story.
            </p>
            <div className="flex gap-3">
              <a
                data-ocid="footer.link"
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{
                  border: "2px solid oklch(0.65 0.22 340)",
                  color: "oklch(0.65 0.22 340)",
                }}
                aria-label="Instagram"
              >
                <SiInstagram className="w-4 h-4" />
              </a>
              <a
                data-ocid="footer.link"
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{
                  border: "2px solid oklch(0.78 0.12 210)",
                  color: "oklch(0.78 0.12 210)",
                }}
                aria-label="TikTok"
              >
                <SiTiktok className="w-4 h-4" />
              </a>
              <a
                data-ocid="footer.link"
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{
                  border: "2px solid oklch(0.55 0.2 290)",
                  color: "oklch(0.55 0.2 290)",
                }}
                aria-label="YouTube"
              >
                <SiYoutube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Sections Links */}
          <div>
            <h4 className="font-display text-sm uppercase tracking-widest text-white mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5">
              {SECTIONS_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    data-ocid="footer.link"
                    onClick={() => handleNavClick(link.href)}
                    className="text-sm transition-colors hover:text-white"
                    style={{ color: "oklch(0.7 0.02 264)" }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* About Links */}
          <div>
            <h4 className="font-display text-sm uppercase tracking-widest text-white mb-4">
              Info
            </h4>
            <ul className="space-y-2.5">
              {ABOUT_LINKS.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    data-ocid="footer.link"
                    onClick={() => handleNavClick(link.href)}
                    className="text-sm transition-colors hover:text-white"
                    style={{ color: "oklch(0.7 0.02 264)" }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Divider */}
        <div
          className="border-t mb-6"
          style={{ borderColor: "oklch(1 0 0 / 0.08)" }}
        />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs" style={{ color: "oklch(0.5 0.015 264)" }}>
            © {new Date().getFullYear()} Craving Fever. All rights reserved. 🔥
          </p>
          <p className="text-xs" style={{ color: "oklch(0.5 0.015 264)" }}>
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
              style={{ color: "oklch(0.78 0.12 210)" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
