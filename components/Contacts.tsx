import { profile } from "@/lib/config";
import { ArrowUpRight, Mail, MessageCircle, Phone, Send } from "lucide-react";

export function Contacts() {
  const { telegram, phone, whatsapp, email } = profile.contacts;
  const contacts = [
    {
      label: "Telegram",
      value: telegram,
      href: "https://t.me/" + telegram.replace(/^@/, ""),
      icon: Send,
    },
    { label: "Телефон", value: phone, href: "tel:" + phone.replace(/[^+\d]/g, ""), icon: Phone },
    {
      label: "WhatsApp",
      value: whatsapp,
      href: "https://wa.me/" + whatsapp.replace(/\D/g, ""),
      icon: MessageCircle,
    },
    { label: "Электронная почта", value: email, href: "mailto:" + email, icon: Mail },
  ].filter((contact) => contact.value);
  return (
    <section id="contacts" className="section contacts">
      <div className="shell contact-layout">
        <div className="contact-info">
          <h2>
            Давайте создадим <span>что-то вместе</span>
          </h2>
          <p>
            Расскажите, какой сайт вам нужен или какую задачу вы хотите автоматизировать. Я предложу
            решение и оценю объём работы.
          </p>
        </div>
        <div className="contact-box">
          <h3>{profile.fullName}</h3>
          <p>Веб-разработка и автоматизация на Python</p>
          {contacts.map(({ label, value, href, icon: Icon }) => (
            <a key={label} className="contact-method" href={href}>
              <Icon size={22} aria-hidden="true" />
              <span>
                <small>{label}</small>
                {value}
              </span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
