import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { GROUP, NAV, WHATSAPP } from "../lib/constants";
import { MagneticButton } from "./MagneticButton";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl px-3 py-2.5 transition-[background,box-shadow,border-color] duration-300 ${
          scrolled || open ? "glass" : "border border-transparent bg-transparent"
        }`}
      >
        <a href="#inicio" className="shrink-0">
          <img
            src="/logo-viajando-com-sthefanny.png"
            alt="Viajando com Sthefanny"
            className="h-11 w-auto rounded-xl sm:h-12"
          />
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-xl px-3 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:bg-white/70 hover:text-zinc-900"
            >
              {item.label}
            </a>
          ))}
          <MagneticButton
            href={WHATSAPP}
            external
            className="ml-2 bg-gradient-to-r from-violet-500 via-violet-600 to-fuchsia-600 shadow-[0_10px_30px_rgba(124,58,237,0.35)]"
          >
            Falar no WhatsApp
          </MagneticButton>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-violet-200/60 bg-white/70 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <div className="space-y-1.5">
            <span className={`block h-0.5 w-5 bg-zinc-800 transition ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-5 bg-zinc-800 transition ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-5 bg-zinc-800 transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="glass mx-auto mt-2 max-w-6xl rounded-2xl p-3 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-base font-semibold text-zinc-900 hover:bg-white/70"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={GROUP}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-semibold text-emerald-700 hover:bg-white/70"
              >
                Grupo oficial
              </a>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-1 rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-600 px-4 py-3 text-center font-bold text-white"
              >
                Falar no WhatsApp
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
