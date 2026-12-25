"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Phone } from "./icons";

const LINKS = [
  { id: "rreth-nesh", href: "#rreth-nesh", label: "Rreth nesh" },
  { id: "sherbimet", href: "#sherbimet", label: "Shërbimet" },
  { id: "galeria", href: "#galeria", label: "Galeria" },
  { id: "si-funksionon", href: "#si-funksionon", label: "Si funksionon" },
];

const SPY_IDS = ["rreth-nesh", "sherbimet", "galeria", "si-funksionon", "kontakti"];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const headerRef = useRef(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 8);
      const hh = headerRef.current ? headerRef.current.offsetHeight : 72;
      const probe = y + hh + Math.min(window.innerHeight * 0.3, 220);
      let cur = "";
      for (const id of SPY_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top + y <= probe) cur = id;
      }
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 4) cur = "kontakti";
      setActive(cur);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1000) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    document.body.classList.add("is-locked");
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.body.classList.remove("is-locked");
    };
  }, [open]);

  const close = useCallback(() => setOpen(false), []);

  return (
    <header
      ref={headerRef}
      className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-menu-open" : ""}`}
    >
      <div className="container header__inner">
        <a href="#kreu" className="brand" onClick={close} aria-label="BS Furniture — kreu">
          <span className="brand__mark" aria-hidden="true">
            BS
          </span>
          <span className="brand__text">
            <span className="brand__name">BS Furniture</span>
            <span className="brand__sub">Karpenteria · Prishtinë</span>
          </span>
        </a>

        <nav className="nav" aria-label="Navigimi kryesor">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={l.href}
              className={`nav__link${active === l.id ? " is-active" : ""}`}
              aria-current={active === l.id ? "location" : undefined}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <a className="btn btn--primary btn--sm header__cta" href="#kontakti">
            Na kontaktoni
          </a>
          <a
            className="icon-btn header__call"
            href="tel:+38345321061"
            aria-label="Na telefononi: +383 45 321 061"
          >
            <Phone size={18} />
          </a>
          <button
            type="button"
            className={`menu-btn${open ? " is-open" : ""}`}
            aria-expanded={open}
            aria-controls="menu-mobil"
            aria-label={open ? "Mbyll menunë" : "Hap menunë"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="menu-btn__bars" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>

      <div
        id="menu-mobil"
        className={`mobile-menu${open ? " is-open" : ""}`}
        aria-hidden={!open}
        inert={!open ? true : undefined}
      >
        <nav className="mobile-menu__nav" aria-label="Navigimi celular">
          {LINKS.map((l, i) => (
            <a
              key={l.id}
              href={l.href}
              className={`mobile-menu__link${active === l.id ? " is-active" : ""}`}
              onClick={close}
            >
              <span className="mobile-menu__n" aria-hidden="true">
                0{i + 1}
              </span>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu__foot">
          <a className="btn btn--primary btn--block" href="#kontakti" onClick={close}>
            Na kontaktoni
          </a>
          <a className="mobile-menu__phone" href="tel:+38345321061" onClick={close}>
            <Phone size={18} /> +383 45 321 061
          </a>
          <p className="mobile-menu__meta">
            Rruga Xhelal Mitrovica, Prishtinë 10000
            <br />
            E Hënë – E Shtunë · 09:00 – 18:00
          </p>
        </div>
      </div>
    </header>
  );
}
