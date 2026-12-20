"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, LayoutGrid } from "lucide-react";
import { profile } from "@/lib/config";
import { projects } from "@/lib/projects";
import { ProjectDialog } from "./Projects";

function Showcase() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const start = useRef<[number, number] | null>(null);
  const item = projects[index];
  const image = item.image ?? item.slug;

  return (
    <div className="showcase" role="group" aria-label="Учебные проекты">
      <button
        type="button"
        className="showcase-open"
        aria-haspopup="dialog"
        aria-label={"Подробнее о проекте " + item.title}
        onClick={() => setOpen(true)}
        onTouchStart={(e) => {
          const t = e.touches[0];
          start.current = e.touches.length === 1 ? [t.clientX, t.clientY] : null;
        }}
        onTouchEnd={(e) => {
          if (!start.current) return;
          const t = e.changedTouches[0];
          const dx = t.clientX - start.current[0];
          const dy = t.clientY - start.current[1];
          start.current = null;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            setIndex((i) => (i + (dx > 0 ? -1 : 1) + projects.length) % projects.length);
          }
        }}
      >
        <span key={image} className="showcase-screens">
          <Image
            className="wide-shot"
            src={"/images/" + image + ".webp"}
            width={1440}
            height={910}
            alt=""
            draggable={false}
            unoptimized
            loading="eager"
            fetchPriority="high"
          />
          <Image
            className="narrow-shot"
            src={"/images/" + image + "-mobile.webp"}
            width={390}
            height={855}
            alt=""
            draggable={false}
            unoptimized
            loading="eager"
          />
        </span>
        <span className="showcase-caption" aria-live="polite" aria-atomic="true">
          <strong>
            {item.title} <ArrowUpRight size={20} />
          </strong>
          <span>Учебный проект</span>
        </span>
      </button>
      <div className="project-strip" role="group" aria-label="Выбрать проект">
        {projects.map((project, i) => (
          <button
            type="button"
            key={project.slug}
            aria-label={"Показать " + project.title}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            <Image
              src={"/images/" + (project.image ?? project.slug) + ".webp"}
              alt=""
              width={144}
              height={91}
              loading="eager"
            />
          </button>
        ))}
      </div>
      {open && <ProjectDialog item={item} onDismiss={() => setOpen(false)} />}
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="hero relative" aria-labelledby="hero-title">
      <div className="shell hero-stage relative">
        <h1 id="hero-title">
          Создаю сайты, <br />
          скрипты, парсеры <br />и Telegram-ботов <br />
          <span>для бизнеса.</span>
        </h1>
        <Showcase />
        <p className="intro-copy">
          Помогаю привлекать клиентов и экономить время на рутине. Разработаю сайт, настрою сбор
          данных и подготовку отчётов на Python или создам бота, который примет заявку прямо в
          Telegram.
        </p>
        <div className="hero-actions flex flex-wrap">
          <a href="#contacts" className="button primary">
            Обсудить мой проект <ArrowUpRight size={21} />
          </a>
          <a href="#projects" className="button outlined">
            <LayoutGrid size={18} /> Смотреть работы
          </a>
        </div>
        {profile.available && (
          <div className="status flex items-center">
            <span />
            Открыта к новым проектам
          </div>
        )}
      </div>
      <div className="shell hero-bottom flex items-center justify-between">
        <a className="scroll-cue inline-flex items-center" href="#benefits">
          <span>
            <ArrowDown size={17} />
          </span>
          Листайте вниз
        </a>
      </div>
    </section>
  );
}
