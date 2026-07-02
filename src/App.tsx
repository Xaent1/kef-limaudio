import { useState } from "react";
import Header from "./components/Header";
import Logo from "./components/Logo";
import Icon from "./components/Icon";
import Reveal from "./components/Reveal";
import Counter from "./components/Counter";
import LeadForm from "./components/LeadForm";
import { products, features, steps, testimonials, faqs, stats } from "./data";

import lifeShelf from "./assets/products/ls50meta-life.jpg";
import lifeCinema from "./assets/products/xio-life.jpg";
import lifeHeadphones from "./assets/products/mu7-life.jpg";
import r7meta from "./assets/products/r7meta.png";

/* ---------------- Hero ---------------- */
function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16 lg:pt-20">
      <div className="pointer-events-none absolute -top-40 left-1/3 h-[600px] w-[600px] animate-floaty rounded-full bg-white/[0.07] blur-[130px]" />
      <div className="container-x relative grid items-center gap-14 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-pattern px-4 py-1.5 font-body text-xs text-brand-gray">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-white" />
              Официальный поставщик KEF
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-6 font-heading text-4xl font-semibold leading-[1.05] text-brand-white sm:text-5xl lg:text-6xl">
              Звук, который<br />слышно сердцем
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-lg font-body text-lg text-brand-gray">
              Подберём акустику KEF под вашу комнату и бюджет, привезём и настроим.
              А дальше ваш личный специалист остаётся на связи{" "}
              <span className="text-brand-white">навсегда</span> — поможет обновить
              систему, подключить новое устройство и ответит на любой вопрос.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-lg bg-brand-white px-8 py-4 font-heading text-sm font-semibold uppercase tracking-[0.2em] text-brand-black transition hover:bg-brand-gray"
              >
                Узнать цену
                <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#catalog"
                className="rounded-lg border border-brand-pattern px-8 py-4 font-heading text-sm font-semibold uppercase tracking-[0.2em] text-brand-white transition hover:border-brand-gray"
              >
                Смотреть каталог
              </a>
            </div>
          </Reveal>
          <Reveal delay={320}>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-body text-sm text-brand-gray">
              <span className="flex items-center gap-2"><Icon name="tune" className="h-4 w-4 text-brand-white" /> Подбор под комнату</span>
              <span className="flex items-center gap-2"><Icon name="infinity" className="h-4 w-4 text-brand-white" /> Специалист навсегда</span>
              <span className="flex items-center gap-2"><Icon name="shield" className="h-4 w-4 text-brand-white" /> Официальная гарантия</span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative">
          <div className="relative overflow-hidden rounded-3xl border border-brand-pattern">
            <img
              src={lifeShelf}
              alt="Акустика KEF LS50 Meta в интерьере"
              className="h-full w-full object-cover transition-transform duration-[1.2s] hover:scale-105"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-brand-pattern bg-black/80 px-6 py-4 backdrop-blur-md sm:block">
            <p className="font-heading text-2xl font-semibold text-brand-white">Uni-Q</p>
            <p className="font-body text-xs text-brand-gray">12-е поколение драйвера</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Value band (второй экран) ---------------- */
function ValueBand() {
  const values = [
    {
      icon: "tune" as const,
      title: "Персональный подбор",
      desc: "Инженер подберёт систему под площадь комнаты, акустику и бюджет — без переплат за то, что вам не нужно.",
    },
    {
      icon: "infinity" as const,
      title: "Пожизненная поддержка специалиста",
      desc: "Ваш личный эксперт остаётся на связи навсегда: поможет обновить систему, подключить новое устройство и ответит на любой вопрос — хоть через год, хоть через пять.",
    },
    {
      icon: "support" as const,
      title: "Помощь с выбором и настройкой",
      desc: "Проконсультируем перед покупкой, привезём, установим и откалибруем звук. И подскажем, как развивать систему дальше.",
    },
  ];
  return (
    <section className="border-t border-brand-pattern/40 py-20">
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <p className="heading-tracked text-xs text-brand-gray">Больше, чем магазин</p>
          <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight text-brand-white sm:text-4xl">
            Не просто продаём — сопровождаем ваш звук всю жизнь
          </h2>
          <p className="mt-4 font-body text-brand-gray">
            Мы подбираем акустику под вас и остаёмся рядом после покупки. С Limaudio
            у вас всегда есть специалист, который поможет с настройкой, выбором и
            обновлением системы.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 110}>
              <div className="flex h-full flex-col rounded-2xl border border-brand-pattern bg-white/[0.02] p-8 transition hover:border-brand-gray/60 hover:bg-white/[0.04]">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-white text-brand-black">
                  <Icon name={v.icon} className="h-7 w-7" />
                </span>
                <h3 className="mt-6 font-heading text-xl font-semibold text-brand-white">{v.title}</h3>
                <p className="mt-3 font-body text-brand-gray">{v.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={200} className="mt-10 flex justify-center">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-lg bg-brand-white px-8 py-4 font-heading text-sm font-semibold uppercase tracking-[0.2em] text-brand-black transition hover:bg-brand-gray"
          >
            Получить подбор и консультацию
            <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Marquee ---------------- */
function Marquee() {
  const items = [
    "Uni-Q Driver",
    "Metamaterial Absorption",
    "Официальная гарантия",
    "Dolby Atmos",
    "Hi-Fi без компромиссов",
    "Настройка под комнату",
  ];
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-brand-pattern/40 py-5">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-heading text-sm uppercase tracking-[0.25em] text-brand-gray/70">
            {t}
            <span className="h-1 w-1 rounded-full bg-brand-gray/40" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Stats ---------------- */
function Stats() {
  return (
    <section className="py-16">
      <div className="container-x grid grid-cols-2 gap-8 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 80} className="text-center">
            <p className="font-heading text-4xl font-semibold text-brand-white sm:text-5xl">
              <Counter to={Number(s.value)} suffix={s.suffix} />
            </p>
            <p className="mt-2 font-body text-sm text-brand-gray">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Catalog ---------------- */
function Catalog() {
  return (
    <section id="catalog" className="border-t border-brand-pattern/40 py-24">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="heading-tracked text-xs text-brand-gray">Каталог</p>
          <h2 className="mt-4 font-heading text-3xl font-semibold text-brand-white sm:text-4xl">
            Все категории KEF
          </h2>
          <p className="mt-4 font-body text-brand-gray">
            От компактных полочных мониторов до референсных напольных систем —
            подберём решение под вашу комнату, задачи и бюджет.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <Reveal key={p.model} delay={(i % 3) * 90} as="article">
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-pattern bg-white/[0.02] transition hover:border-brand-gray/60">
                {/* фото на светлой панели, белый фон растворяется через multiply */}
                <div className="relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-b from-[#f4f5f6] to-[#dcdee1] p-6">
                  <span className="absolute left-4 top-4 rounded-full bg-black/80 px-3 py-1 font-body text-[10px] uppercase tracking-[0.2em] text-brand-white">
                    {p.tag}
                  </span>
                  <img
                    src={p.image}
                    alt={`KEF ${p.model}`}
                    className="product-blend max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-brand-gray">
                    <Icon name={p.icon} className="h-5 w-5" />
                    <span className="font-body text-sm">{p.name}</span>
                  </div>
                  <h3 className="mt-2 font-heading text-xl font-semibold text-brand-white">
                    KEF {p.model}
                  </h3>
                  <p className="mt-3 flex-1 font-body text-sm text-brand-gray">{p.desc}</p>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="font-heading text-sm text-brand-white">{p.price}</span>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-white transition group-hover:gap-3"
                    >
                      Узнать цену
                      <Icon name="arrow" className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Featured ---------------- */
function Featured() {
  return (
    <section className="relative overflow-hidden border-t border-brand-pattern/40 py-24">
      <div className="pointer-events-none absolute right-0 top-1/4 h-[500px] w-[500px] animate-floaty rounded-full bg-white/[0.05] blur-[120px]" />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-2">
        <Reveal className="order-2 lg:order-1">
          <p className="heading-tracked text-xs text-brand-gray">Флагман</p>
          <h2 className="mt-4 font-heading text-3xl font-semibold text-brand-white sm:text-4xl">
            KEF R7 Meta
          </h2>
          <p className="mt-5 max-w-md font-body text-brand-gray">
            Трёхполосная напольная система, которая наполняет комнату звуком
            концертного зала. Драйвер Uni-Q 12-го поколения и технология
            Metamaterial Absorption убирают искажения — остаётся только чистая музыка.
          </p>
          <ul className="mt-8 grid gap-3">
            {[
              "Драйвер Uni-Q 12-го поколения",
              "Технология Metamaterial Absorption",
              "Мощная сцена для комнат от 20 м²",
              "Три варианта отделки под интерьер",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3 font-body text-brand-gray">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-white text-brand-black">
                  <Icon name="check" className="h-3.5 w-3.5" />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="mt-9 inline-flex items-center gap-2 rounded-lg bg-brand-white px-8 py-4 font-heading text-sm font-semibold uppercase tracking-[0.2em] text-brand-black transition hover:bg-brand-gray"
          >
            Узнать цену R7 Meta
            <Icon name="arrow" className="h-4 w-4" />
          </a>
        </Reveal>

        <Reveal delay={150} className="order-1 flex justify-center lg:order-2">
          <div className="relative flex h-[420px] w-full items-center justify-center rounded-3xl bg-gradient-to-b from-[#f4f5f6] to-[#d3d5d8]">
            <img src={r7meta} alt="KEF R7 Meta" className="product-blend max-h-[380px] object-contain" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Why ---------------- */
function Why() {
  return (
    <section id="why" className="border-t border-brand-pattern/40 py-24">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Reveal>
              <p className="heading-tracked text-xs text-brand-gray">Почему KEF</p>
              <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight text-brand-white sm:text-4xl">
                Детали создают погружение
              </h2>
              <p className="mt-5 max-w-lg font-body text-brand-gray">
                KEF десятилетиями задаёт стандарт Hi-Fi. Limaudio помогает раскрыть
                этот звук именно в вашем пространстве — с честным подбором и настройкой.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {features.map((f, i) => (
                <Reveal key={f.title} delay={(i % 2) * 100}>
                  <div className="h-full rounded-2xl border border-brand-pattern bg-white/[0.02] p-6 transition hover:border-brand-gray/50">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-pattern text-brand-white">
                      <Icon name={f.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-heading text-lg font-semibold text-brand-white">{f.title}</h3>
                    <p className="mt-2 font-body text-sm text-brand-gray">{f.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={150} className="relative">
            <div className="h-full min-h-[420px] overflow-hidden rounded-3xl border border-brand-pattern">
              <img src={lifeCinema} alt="Домашний кинотеатр KEF" className="h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-heading text-lg font-semibold text-brand-white">Звук для дома и кино</p>
                <p className="mt-1 font-body text-sm text-brand-gray">
                  От музыкальной системы до Dolby Atmos — соберём под вашу задачу.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Process ---------------- */
function Process() {
  return (
    <section id="process" className="border-t border-brand-pattern/40 py-24">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="heading-tracked text-xs text-brand-gray">Как мы работаем</p>
          <h2 className="mt-4 font-heading text-3xl font-semibold text-brand-white sm:text-4xl">
            Четыре шага до идеального звука
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 90}>
              <div className="relative h-full rounded-2xl border border-brand-pattern bg-white/[0.02] p-7">
                <span className="font-heading text-5xl font-light text-brand-gray/25">{s.n}</span>
                <span className="mt-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-white text-brand-black">
                  <Icon name={s.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold text-brand-white">{s.title}</h3>
                <p className="mt-2 font-body text-sm text-brand-gray">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Testimonials ---------------- */
function Testimonials() {
  return (
    <section className="border-t border-brand-pattern/40 py-24">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="heading-tracked text-xs text-brand-gray">Отзывы</p>
          <h2 className="mt-4 font-heading text-3xl font-semibold text-brand-white sm:text-4xl">
            Нам доверяют звук в доме
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 100}>
              <figure className="flex h-full flex-col rounded-2xl border border-brand-pattern bg-white/[0.02] p-7">
                <span className="text-brand-white">
                  <Icon name="quote" className="h-8 w-8" />
                </span>
                <div className="mt-3 flex gap-1 text-brand-white">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Icon key={k} name="star" className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 font-body text-brand-gray">{t.text}</blockquote>
                <figcaption className="mt-6 border-t border-brand-pattern/50 pt-4">
                  <p className="font-heading text-sm font-semibold text-brand-white">{t.name}</p>
                  <p className="font-body text-xs text-brand-gray">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CTA + Form ---------------- */
function CtaForm() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-brand-pattern/40 py-24"
    >
      <img
        src={lifeHeadphones}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/70" />
      <div className="container-x relative grid gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <p className="heading-tracked text-xs text-brand-gray">Заявка</p>
          <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight text-brand-white sm:text-4xl">
            Оставьте заявку —<br />назовём цену и подберём систему
          </h2>
          <p className="mt-5 max-w-md font-body text-brand-gray">
            Заполните форму, и специалист Limaudio свяжется с вами в течение
            30 минут. Никакого спама — только польза и честная консультация.
          </p>
          <ul className="mt-8 space-y-3 font-body text-sm text-brand-gray">
            {["Актуальные цены и наличие", "Подбор под вашу комнату", "Официальная гарантия KEF"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-white text-brand-black">
                  <Icon name="check" className="h-3.5 w-3.5" />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={150}>
          <LeadForm />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="border-t border-brand-pattern/40 py-24">
      <div className="container-x max-w-3xl">
        <Reveal className="text-center">
          <p className="heading-tracked text-xs text-brand-gray">Вопросы и ответы</p>
          <h2 className="mt-4 font-heading text-3xl font-semibold text-brand-white sm:text-4xl">
            Коротко о главном
          </h2>
        </Reveal>
        <div className="mt-12 divide-y divide-brand-pattern/50 border-y border-brand-pattern/50">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left"
                >
                  <span className="font-heading text-lg font-medium text-brand-white">{f.q}</span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brand-pattern text-brand-white transition-transform ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    <Icon name="plus" className="h-4 w-4" />
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <p className="overflow-hidden font-body text-brand-gray">{f.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
function Footer() {
  return (
    <footer className="border-t border-brand-pattern/60 py-14">
      <div className="container-x grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs font-body text-sm text-brand-gray/70">
            Официальный поставщик акустики KEF. Премиальный звук — в каждый дом.
          </p>
        </div>
        <div>
          <p className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-brand-white">Каталог</p>
          <ul className="mt-4 space-y-2 font-body text-sm text-brand-gray">
            {products.slice(0, 5).map((p) => (
              <li key={p.model}>
                <a href="#catalog" className="transition hover:text-brand-white">{p.name}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-brand-white">Контакты</p>
          <ul className="mt-4 space-y-2 font-body text-sm text-brand-gray">
            <li><a href="tel:+70000000000" className="transition hover:text-brand-white">+7 (000) 000-00-00</a></li>
            <li><a href="mailto:info@limaudio.ru" className="transition hover:text-brand-white">info@limaudio.ru</a></li>
            <li className="text-brand-gray/70">Ежедневно, 10:00 – 21:00</li>
          </ul>
        </div>
      </div>
      <div className="container-x mt-12 flex flex-col gap-2 border-t border-brand-pattern/40 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-body text-xs text-brand-gray/50">
          © {new Date().getFullYear()} Limaudio. Все права защищены.
        </p>
        <p className="font-body text-xs text-brand-gray/50">
          KEF — зарегистрированная торговая марка KEF Audio (UK) Ltd.
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-brand-black">
      <Header />
      <main>
        <Hero />
        <ValueBand />
        <Marquee />
        <Stats />
        <Catalog />
        <Featured />
        <Why />
        <Process />
        <Testimonials />
        <CtaForm />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
