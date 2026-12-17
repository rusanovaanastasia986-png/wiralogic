"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, LayoutGrid } from "lucide-react";
import { profile } from "@/lib/config";

const sculptures = [
  ["knot", "Переплетение лент из фиолетового стекла"],
  ["coil", "Спираль из синего стекла"],
  ["bloom", "Розовый хрустальный вихрь"],
];

export function Hero() {
  const [index, setIndex] = useState(0);
  const start = useRef<[number, number] | null>(null);
  const change = (increment: number) =>
    setIndex((i) => (i + increment + sculptures.length) % sculptures.length);
  const [file, alt] = sculptures[index];

  return (
    <section id="home" className="hero relative" aria-labelledby="hero-title">
      <div className="sky absolute inset-0 pointer-events-none" aria-hidden="true">
        {Array.from({ length: 95 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 61.13 + i * i * 0.316) % 100) + "%",
              top: ((i * 12.21 + i * i * 0.182) % 100) + "%",
              animationDelay: -(i % 15) + "s",
              opacity: 0.14 + (i % 7) * 0.075,
            }}
          />
        ))}
      </div>
      <div className="shell hero-stage relative">
        <div className="intro relative">
          {profile.available && (
            <div className="status inline-flex items-center">
              <span />
              Открыта к новым проектам
            </div>
          )}
          <h1 id="hero-title">
            Создаю сайты, <br />
            скрипты, парсеры <br />и <span className="spectrum">Telegram-ботов</span> <br />
            для бизнеса.
          </h1>
          <p>
            Помогаю привлекать клиентов и экономить время на рутине. Разработаю сайт, настрою сбор
            данных и подготовку отчётов на Python или создам бота, который примет заявку прямо в
            Telegram.
          </p>
          <div className="hero-actions flex flex-wrap">
            <a href="#contacts" className="button primary magnetic">
              Обсудить мой проект <ArrowUpRight size={21} />
            </a>
            <a href="#projects" className="button outlined magnetic">
              <LayoutGrid size={18} /> Смотреть работы
            </a>
          </div>
        </div>
        <div
          className={"sculpture " + file}
          onTouchStart={(e) => {
            const t = e.touches[0];
            start.current = [t.clientX, t.clientY];
          }}
          onTouchEnd={(e) => {
            if (!start.current) return;
            const t = e.changedTouches[0];
            const dx = t.clientX - start.current[0];
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(t.clientY - start.current[1]))
              change(dx > 0 ? -1 : 1);
            start.current = null;
          }}
        >
          <div className="aura" />
          <div className="orbit orbit-one" aria-hidden="true">
            <i />
          </div>
          <div className="orbit orbit-two" aria-hidden="true">
            <i />
          </div>
          <div className="art-shift">
            <div className="art-float">
              <Image
                key={file}
                src={"/images/" + file + ".webp"}
                alt={alt}
                width={1280}
                height={1280}
                draggable={false}
                unoptimized
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </div>
          <span className="glint glint-a" />
          <span className="glint glint-b" />
          <span className="glint glint-c" />
        </div>
      </div>
      <div className="shell hero-bottom flex items-center justify-between">
        <a className="scroll-cue inline-flex items-center" href="#benefits">
          <span>
            <ArrowDown size={17} />
          </span>
          Листайте вниз
        </a>
        <div
          className="art-controls flex items-center"
          role="group"
          aria-label="Галерея 3D-композиций"
        >
          <div className="art-count flex items-center" aria-live="polite" aria-atomic="true">
            <span>0{index + 1}</span>
            <div>
              <i style={{ transform: "translateX(" + index * 100 + "%)" }} />
            </div>
            03
            <span className="sr-only">{alt}</span>
          </div>
          <button
            type="button"
            className="round"
            aria-label="Предыдущая композиция"
            onClick={() => change(-1)}
          >
            <ArrowLeft size={20} />
          </button>
          <button
            type="button"
            className="round"
            aria-label="Следующая композиция"
            onClick={() => change(1)}
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
