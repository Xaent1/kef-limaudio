import Logo from "./components/Logo";
import UniQ from "./components/UniQ";
import LeadForm from "./components/LeadForm";

const categories = [
  {
    name: "Напольная акустика",
    desc: "Reference, Blade, R Series — флагманский звук для большой комнаты.",
    tag: "Floorstanding",
  },
  {
    name: "Полочная акустика",
    desc: "Легендарная LS50 Meta и серия Q — эталон точности на компактной полке.",
    tag: "Bookshelf",
  },
  {
    name: "Беспроводные системы",
    desc: "LS50 Wireless II, LSX II, LS60 — Hi-Fi без проводов и ресивера.",
    tag: "Wireless",
  },
  {
    name: "Саундбары",
    desc: "KEF XIO — кинематографичный объём в едином корпусе.",
    tag: "Soundbar",
  },
  {
    name: "Сабвуферы",
    desc: "KC62 и KF92 — глубокий бас из корпуса размером с книгу.",
    tag: "Subwoofer",
  },
  {
    name: "Наушники",
    desc: "Mu7 и Mu3 — фирменный звук KEF в дороге и дома.",
    tag: "Headphones",
  },
];

const advantages = [
  {
    title: "Технология Uni-Q",
    desc: "Совмещённый излучатель создаёт единый источник звука — сцена строится точно вокруг вас, где бы вы ни сидели.",
  },
  {
    title: "Официальная гарантия",
    desc: "Только оригинальное оборудование KEF с полной гарантией производителя и поддержкой Limaudio.",
  },
  {
    title: "Подбор под комнату",
    desc: "Инженер рассчитает акустику под площадь, расстановку и ваш стиль прослушивания.",
  },
  {
    title: "Доставка и установка",
    desc: "Привезём, подключим и настроим систему под ключ в любом городе.",
  },
];

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-brand-pattern/60 bg-black/70 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-8 font-body text-sm text-brand-gray md:flex">
          <a href="#catalog" className="transition hover:text-brand-white">Каталог</a>
          <a href="#why" className="transition hover:text-brand-white">Почему KEF</a>
          <a href="#contact" className="transition hover:text-brand-white">Контакты</a>
        </nav>
        <a
          href="#contact"
          className="rounded-lg border border-brand-gray/50 px-5 py-2.5 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-white transition hover:bg-brand-white hover:text-brand-black"
        >
          Оставить заявку
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden pt-16">
      <div className="pointer-events-none absolute -top-40 left-1/4 h-[600px] w-[600px] rounded-full bg-white/[0.06] blur-[120px]" />
      <div className="container-x relative grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <p className="heading-tracked text-xs text-brand-gray">KEF × LIMAUDIO</p>
          <h1 className="mt-6 font-heading text-4xl font-semibold leading-[1.05] text-brand-white sm:text-5xl lg:text-6xl">
            Звук, который<br />слышен сердцем
          </h1>
          <p className="mt-6 max-w-md font-body text-lg text-brand-gray">
            Премиальная акустика KEF с фирменной технологией Uni-Q.
            Официальный поставщик. Подбор, доставка и настройка под ключ.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="rounded-lg bg-brand-white px-8 py-4 font-heading text-sm font-semibold uppercase tracking-[0.2em] text-brand-black transition hover:bg-brand-gray"
            >
              Узнать цену
            </a>
            <a
              href="#catalog"
              className="rounded-lg border border-brand-pattern px-8 py-4 font-heading text-sm font-semibold uppercase tracking-[0.2em] text-brand-white transition hover:border-brand-gray"
            >
              Смотреть каталог
            </a>
          </div>
        </div>
        <div className="flex justify-center lg:justify-end">
          <div className="relative">
            <div className="absolute inset-0 scale-110 rounded-full bg-white/[0.04] blur-3xl" />
            <UniQ size={360} className="relative drop-shadow-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Catalog() {
  return (
    <section id="catalog" className="border-t border-brand-pattern/40 py-24">
      <div className="container-x">
        <div className="max-w-2xl">
          <p className="heading-tracked text-xs text-brand-gray">Каталог</p>
          <h2 className="mt-4 font-heading text-3xl font-semibold text-brand-white sm:text-4xl">
            Все категории KEF
          </h2>
          <p className="mt-4 font-body text-brand-gray">
            От компактных полочных мониторов до референсных напольных систем —
            подберём решение под вашу комнату и задачи.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <a
              key={c.name}
              href="#contact"
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-brand-pattern bg-white/[0.02] p-7 transition hover:border-brand-gray/70 hover:bg-white/[0.04]"
            >
              <div className="mb-6 flex items-center justify-between">
                <UniQ size={64} />
                <span className="font-body text-xs uppercase tracking-[0.2em] text-brand-gray/60">
                  {c.tag}
                </span>
              </div>
              <h3 className="font-heading text-xl font-semibold text-brand-white">
                {c.name}
              </h3>
              <p className="mt-3 flex-1 font-body text-sm text-brand-gray">{c.desc}</p>
              <span className="mt-6 inline-flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-white">
                Узнать цену
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Why() {
  return (
    <section id="why" className="border-t border-brand-pattern/40 py-24">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="heading-tracked text-xs text-brand-gray">Почему KEF</p>
            <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight text-brand-white sm:text-4xl">
              Детали создают погружение
            </h2>
            <p className="mt-5 font-body text-brand-gray">
              KEF десятилетиями задаёт стандарт Hi-Fi. Мы — Limaudio — помогаем
              раскрыть этот звук в вашем пространстве.
            </p>
            <div className="mt-10">
              <a
                href="#contact"
                className="rounded-lg bg-brand-white px-8 py-4 font-heading text-sm font-semibold uppercase tracking-[0.2em] text-brand-black transition hover:bg-brand-gray"
              >
                Получить консультацию
              </a>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {advantages.map((a, i) => (
              <div
                key={a.title}
                className="rounded-2xl border border-brand-pattern bg-white/[0.02] p-7"
              >
                <span className="font-heading text-2xl font-light text-brand-gray/50">
                  0{i + 1}
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold text-brand-white">
                  {a.title}
                </h3>
                <p className="mt-2 font-body text-sm text-brand-gray">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CtaForm() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-brand-pattern/40 py-24">
      <div className="pointer-events-none absolute -bottom-40 right-1/4 h-[500px] w-[500px] rounded-full bg-white/[0.05] blur-[120px]" />
      <div className="container-x relative grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="heading-tracked text-xs text-brand-gray">Заявка</p>
          <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight text-brand-white sm:text-4xl">
            Оставьте заявку —<br />назовём цену и подберём систему
          </h2>
          <p className="mt-5 max-w-md font-body text-brand-gray">
            Заполните форму, и специалист Limaudio свяжется с вами в течение
            30 минут. Никакого спама — только польза.
          </p>
          <ul className="mt-8 space-y-3 font-body text-sm text-brand-gray">
            <li className="flex items-center gap-3">
              <span className="text-brand-white">✓</span> Актуальные цены и наличие
            </li>
            <li className="flex items-center gap-3">
              <span className="text-brand-white">✓</span> Подбор под вашу комнату
            </li>
            <li className="flex items-center gap-3">
              <span className="text-brand-white">✓</span> Официальная гарантия KEF
            </li>
          </ul>
        </div>
        <LeadForm />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-brand-pattern/60 py-12">
      <div className="container-x flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs font-body text-sm text-brand-gray/70">
            Официальный поставщик акустики KEF. Премиальный звук — в каждый дом.
          </p>
        </div>
        <div className="font-body text-sm text-brand-gray">
          <p className="text-brand-white">limaudio.ru</p>
          <p className="mt-2">+7 (000) 000-00-00</p>
          <p className="mt-1">info@limaudio.ru</p>
        </div>
      </div>
      <div className="container-x mt-10 border-t border-brand-pattern/40 pt-6">
        <p className="font-body text-xs text-brand-gray/50">
          © {new Date().getFullYear()} Limaudio. KEF — зарегистрированная торговая марка.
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
        <Catalog />
        <Why />
        <CtaForm />
      </main>
      <Footer />
    </div>
  );
}
