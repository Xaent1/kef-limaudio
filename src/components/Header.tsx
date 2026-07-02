import { useEffect, useState } from "react";
import Logo from "./Logo";
import Icon from "./Icon";

const links = [
  { href: "#catalog", label: "Каталог" },
  { href: "#why", label: "Почему KEF" },
  { href: "#process", label: "Как мы работаем" },
  { href: "#faq", label: "Вопросы" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-brand-pattern/60 bg-black/80 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between lg:h-20">
        <a href="#top" className="shrink-0">
          <Logo />
        </a>

        <nav className="hidden items-center gap-8 font-body text-sm text-brand-gray lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-brand-white">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href="tel:+70000000000"
            className="flex items-center gap-2 font-body text-sm text-brand-white transition hover:text-brand-gray"
          >
            <Icon name="phone" className="h-4 w-4" />
            +7 (000) 000-00-00
          </a>
          <a
            href="#contact"
            className="rounded-lg bg-brand-white px-5 py-2.5 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-black transition hover:bg-brand-gray"
          >
            Оставить заявку
          </a>
        </div>

        {/* мобильная кнопка */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-brand-pattern text-brand-white lg:hidden"
          aria-label="Меню"
        >
          <span className="relative block h-4 w-5">
            <span
              className={`absolute left-0 h-0.5 w-5 bg-current transition-all ${
                open ? "top-2 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-2 h-0.5 w-5 bg-current transition-all ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-5 bg-current transition-all ${
                open ? "top-2 -rotate-45" : "top-4"
              }`}
            />
          </span>
        </button>
      </div>

      {/* мобильное меню */}
      <div
        className={`overflow-hidden border-t border-brand-pattern/40 bg-black/95 backdrop-blur-md transition-all duration-300 lg:hidden ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <nav className="container-x flex flex-col gap-1 py-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 font-body text-brand-gray transition hover:bg-white/5 hover:text-brand-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-lg bg-brand-white px-5 py-3.5 text-center font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-black"
          >
            Оставить заявку
          </a>
        </nav>
      </div>
    </header>
  );
}
