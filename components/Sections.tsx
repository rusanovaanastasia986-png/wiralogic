import Image from "next/image";
import { ArrowUp, ArrowUpRight, Braces } from "lucide-react";
import { profile } from "@/lib/config";
import { benefits, services, steps, faq } from "@/lib/sections";

export function Benefits() {
  return (
    <section id="benefits" className="shell section">
      <h2 className="reveal">
        Больше времени на клиентов.
        <br />
        <span>Меньше ручной работы.</span>
      </h2>
      <div className="benefits reveal grid">
        {benefits.map(({ title, text, icon: Icon, art }) => {
          return (
            <article className="tile tilt" key={title}>
              {art && <Image className="tile-art" src={art} width={280} height={280} alt="" />}
              <Icon className="feature-icon" size={30} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="shell section">
      <h2 className="reveal">
        Ваши идеи. <span>Мои технологии.</span>
      </h2>
      <div className="services grid reveal">
        {services.map(({ title, text, icon: Icon }) => {
          return (
            <article className="tile service tilt" key={title}>
              <div className="flex items-start gap-5">
                <Icon className="feature-icon" size={27} aria-hidden="true" />
                <h3>{title}</h3>
              </div>
              <p>{text}</p>
              <a href="#contacts" className="link" aria-label={"Обсудить услугу «" + title + "»"}>
                Обсудить <ArrowUpRight size={18} />
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="shell section about grid items-center">
      <div className="portrait reveal">
        <Image
          src={profile.photo}
          alt={profile.photoAlt}
          width={760}
          height={900}
          sizes="(max-width:760px) 90vw, 40vw"
        />
      </div>
      <div className="reveal">
        <h2>
          Ваш проект — больше, <span>чем просто код.</span>
        </h2>
        <p>
          Меня зовут Ирина. Я создаю сайты, которые помогают бизнесу выделяться и привлекать
          клиентов. Продумываю каждый шаг посетителя от знакомства с вашими услугами до отправки
          заявки.
        </p>
        <p className="mt-4">
          Также пишу на Python скрипты для автоматизации рутинных задач, создаю парсеры для сбора
          данных с сайтов и разрабатываю Telegram-ботов для приёма заявок и отправки уведомлений.
        </p>
        <ul className="tags" aria-label="Технологии">
          {profile.technologies.map((tech) => (
            <li key={tech}>
              <Braces size={15} aria-hidden="true" />
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="shell section split">
      <h2 className="reveal">
        От вашей идеи <span>до запуска проекта.</span>
      </h2>
      <ol className="timeline">
        {steps.map(({ title, text }, i) => (
          <li key={title} className="reveal">
            <span>{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="shell section split">
      <h2 className="reveal">
        Частые <span>вопросы</span>
      </h2>
      <div className="faq reveal">
        {faq.map(({ question, answer }) => (
          <details key={question} name="faq">
            <summary>
              {question}
              <span aria-hidden="true" />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="shell flex flex-wrap items-center justify-between gap-6">
      <div>
        <p>
          © {new Date().getFullYear()} {profile.brand}
        </p>
        <p>Самозанятая {profile.fullName}</p>
        <a className="link break-all" href={"mailto:" + profile.contacts.email}>
          {profile.contacts.email}
        </a>
      </div>
      <a className="link" href="#home">
        Наверх <ArrowUp size={18} />
      </a>
    </footer>
  );
}
