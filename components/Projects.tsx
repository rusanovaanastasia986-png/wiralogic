"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { projects, projectCategories, type Project } from "@/lib/projects";
import { Dialog } from "./Dialog";

function Screen({ item, mobile = false }: { item: Project; mobile?: boolean }) {
  const image = (item.image ?? item.slug) + (mobile ? "-mobile" : "");
  return (
    <div className={mobile ? "phone" : "laptop"}>
      <div className={"screen " + item.slug}>
        <Image
          src={"/images/" + image + ".webp"}
          alt=""
          fill
          quality={88}
          sizes={mobile ? "140px" : "(max-width: 960px) 68vw, (max-width: 1720px) 39vw, 650px"}
        />
      </div>
    </div>
  );
}

function Preview({ item }: { item: Project }) {
  return (
    <div className={"preview preview-" + item.slug} aria-hidden="true">
      <Screen item={item} />
      <Screen item={item} mobile />
    </div>
  );
}

function projectLabel(item: Project) {
  return item.category + " · " + item.subtitle;
}

function ProjectLink({ item, primary = false }: { item: Project; primary?: boolean }) {
  return (
    <a
      className={primary ? "button primary" : "link"}
      href={item.url}
      target="_blank"
      rel="noopener"
      aria-label={"Смотреть сайт " + item.title + " в новой вкладке"}
    >
      Смотреть сайт <ArrowUpRight size={primary ? 19 : 18} />
    </a>
  );
}

function ProjectDetails({ item }: { item: Project }) {
  return (
    <div className="case">
      <h2>{item.title}</h2>
      <p className="project-label">{projectLabel(item)}</p>
      <Preview item={item} />
      <h3>Задача</h3>
      <p>{item.task}</p>
      <h3>Решение</h3>
      <p>{item.solution}</p>
      <h3>Дизайн</h3>
      <p>{item.design}</p>
      <ProjectLink item={item} primary />
    </div>
  );
}

export function ProjectDialog({ item, onDismiss }: { item: Project; onDismiss: () => void }) {
  return (
    <Dialog onDismiss={onDismiss} label={"Кейс " + item.title}>
      <ProjectDetails item={item} />
    </Dialog>
  );
}

export function Projects() {
  const [filter, setFilter] = useState("Все");
  const [selected, setSelected] = useState<Project | null>(null);
  const reduceMotion = useReducedMotion();
  const filteredProjects = projects.filter((item) => filter === "Все" || item.category === filter);
  return (
    <section className="shell section" id="projects">
      <h2>
        Работы, которые <span>говорят сами за себя.</span>
      </h2>
      <p className="projects-note">
        Все сайты в этом разделе я разработала как учебные проекты, чтобы показать свои навыки.
        Названия компаний, контакты и условия оказания услуг на этих сайтах приведены для примера.
      </p>
      <div className="filters flex flex-wrap gap-2" role="group" aria-label="Фильтр проектов">
        {["Все", ...projectCategories].map((category) => (
          <button
            key={category}
            aria-pressed={category === filter}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="projects-grid">
        <AnimatePresence mode="popLayout" initial={false}>
          {filteredProjects.map((item) => (
            <motion.article
              key={item.slug}
              className="project"
              layout={!reduceMotion}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              transition={{ duration: reduceMotion ? 0 : 0.3 }}
            >
              <button
                className="open-preview"
                onClick={() => setSelected(item)}
                aria-haspopup="dialog"
              >
                <span className="sr-only">
                  Посмотреть кейс {item.title}, {item.subtitle}
                </span>
                <Preview item={item} />
              </button>
              <div className="project-copy">
                <h3>{item.title}</h3>
                <p className="project-label">{projectLabel(item)}</p>
                <p>{item.task}</p>
                <div className="flex items-center flex-wrap gap-x-6 gap-y-2">
                  <button
                    className="button outlined small"
                    onClick={() => setSelected(item)}
                    aria-haspopup="dialog"
                    aria-label={"Подробнее о проекте " + item.title}
                  >
                    Подробнее <ArrowRight size={17} />
                  </button>
                  <ProjectLink item={item} />
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
      {selected && <ProjectDialog item={selected} onDismiss={() => setSelected(null)} />}
    </section>
  );
}
