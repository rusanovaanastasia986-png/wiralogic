"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { navigation } from "@/lib/config";
import { Brand } from "./Brand";

export function Header() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = navigation.map(([id]) => document.getElementById(id)!);
    let frame = 0;
    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const progress = window.scrollY / Math.max(doc.scrollHeight - innerHeight, 1);
      const current = sections.findLast(
        (section) => section.getBoundingClientRect().top <= innerHeight * 0.35,
      );
      setActive(progress > 0.995 ? "contacts" : (current?.id ?? "home"));
      doc.style.setProperty("--progress", String(Math.max(0, Math.min(1, progress))));
    };
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <a className="skip" href="#content">
        Перейти к содержанию
      </a>
      <div className="progress" aria-hidden="true" />
      <header
        ref={header}
        className={"header shell flex items-center justify-between" + (open ? " expanded" : "")}
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <Brand />
        <button
          ref={toggle}
          type="button"
          className="burger"
          aria-controls="primary"
          aria-expanded={open}
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
        <nav id="primary" aria-label="Основное меню">
          {navigation.map(([id, label]) => (
            <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <a href="#contacts" className="button primary small">
          Обсудить проект <ArrowUpRight size={18} />
        </a>
      </header>
    </>
  );
}
