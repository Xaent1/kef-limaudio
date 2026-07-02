import type { IconName } from "./components/Icon";

import ls50meta from "./assets/products/ls50meta.png";
import ls60 from "./assets/products/ls60.png";
import r7meta from "./assets/products/r7meta.png";
import mu7 from "./assets/products/mu7.png";
import xio from "./assets/products/xio.png";
import kc62 from "./assets/products/kc62.png";

export type Product = {
  name: string;
  model: string;
  desc: string;
  price: string;
  tag: string;
  icon: IconName;
  image: string;
  featured?: boolean;
};

export const products: Product[] = [
  {
    name: "Напольная акустика",
    model: "R7 Meta",
    desc: "Трёхполосная напольная система с драйвером Uni-Q 12-го поколения. Масштабный, детальный звук для большой комнаты.",
    price: "от 420 000 ₽",
    tag: "Floorstanding",
    icon: "floor",
    image: r7meta,
    featured: true,
  },
  {
    name: "Полочная акустика",
    model: "LS50 Meta",
    desc: "Легендарный монитор с технологией Metamaterial Absorption. Эталон точности на компактной полке.",
    price: "от 160 000 ₽",
    tag: "Bookshelf",
    icon: "speaker",
    image: ls50meta,
  },
  {
    name: "Беспроводные системы",
    model: "LS60 Wireless",
    desc: "Полноценная Hi-Fi-система без проводов и ресивера. Стриминг, ЦАП и усиление — уже внутри.",
    price: "от 720 000 ₽",
    tag: "Wireless",
    icon: "wireless",
    image: ls60,
  },
  {
    name: "Саундбары",
    model: "XIO",
    desc: "Dolby Atmos 5.1.2 и 820 Вт в одном корпусе. Кинематографичный объём без россыпи колонок.",
    price: "от 280 000 ₽",
    tag: "Soundbar",
    icon: "soundbar",
    image: xio,
  },
  {
    name: "Сабвуферы",
    model: "KC62",
    desc: "Глубокий бас до 11 Гц из корпуса размером с футбольный мяч. Технология Uni-Core.",
    price: "от 190 000 ₽",
    tag: "Subwoofer",
    icon: "sub",
    image: kc62,
  },
  {
    name: "Наушники",
    model: "Mu7",
    desc: "Беспроводные наушники с активным шумоподавлением и фирменным звуком KEF в дороге.",
    price: "от 45 000 ₽",
    tag: "Headphones",
    icon: "headphones",
    image: mu7,
  },
];

export type Feature = { icon: IconName; title: string; desc: string };

export const features: Feature[] = [
  {
    icon: "speaker",
    title: "Технология Uni-Q",
    desc: "Совмещённый излучатель создаёт единый источник звука. Идеальная сцена в любой точке комнаты, а не только в «сладкой точке».",
  },
  {
    icon: "shield",
    title: "Официальная гарантия",
    desc: "Только оригинальное оборудование KEF с полной гарантией производителя и сервисной поддержкой Limaudio.",
  },
  {
    icon: "tune",
    title: "Подбор под комнату",
    desc: "Инженер рассчитает акустику под площадь, расстановку и ваш стиль прослушивания — без лишних трат.",
  },
  {
    icon: "truck",
    title: "Доставка и установка",
    desc: "Привезём, подключим и настроим систему под ключ. Вы просто нажимаете play.",
  },
];

export type Step = { n: string; title: string; desc: string; icon: IconName };

export const steps: Step[] = [
  { n: "01", title: "Заявка", desc: "Оставляете заявку — перезвоним в течение 30 минут.", icon: "phone" },
  { n: "02", title: "Подбор", desc: "Инженер подбирает систему под вашу комнату и бюджет.", icon: "tune" },
  { n: "03", title: "Доставка", desc: "Бережно доставляем оборудование в любой город России.", icon: "truck" },
  { n: "04", title: "Настройка", desc: "Устанавливаем и калибруем звук под ключ.", icon: "check" },
];

export type Testimonial = { name: string; role: string; text: string };

export const testimonials: Testimonial[] = [
  {
    name: "Андрей, Москва",
    role: "LS50 Meta + сабвуфер",
    text: "Долго выбирал между несколькими брендами. В Limaudio не стали навязывать самое дорогое — наоборот, отговорили от лишнего и подобрали под комнату. Через полгода добавил сабвуфер по их совету, менеджер до сих пор на связи.",
  },
  {
    name: "Екатерина, Санкт-Петербург",
    role: "Саундбар XIO",
    text: "Сначала расспросили про комнату и телевизор, и только потом предложили вариант — без впаривания. Установили аккуратно, показали, как управлять. Позже был вопрос по настройке — ответили в тот же день.",
  },
  {
    name: "Дмитрий, Казань",
    role: "LS60 Wireless",
    text: "В аудио не разбираюсь, боялся, что продадут ненужное. Специалист спокойно объяснил разницу и подобрал систему под мой бюджет. Год пользуюсь, недавно писал по обновлению прошивки — помогли удалённо.",
  },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "Почему цены по запросу?",
    a: "Стоимость зависит от конфигурации, комплектации и текущего курса. Мы называем актуальную цену и часто предлагаем условия выгоднее розницы — оставьте заявку, и менеджер озвучит финальную сумму.",
  },
  {
    q: "Оборудование оригинальное?",
    a: "Да. Limaudio — официальный поставщик KEF. Всё оборудование новое, с гарантией производителя и полной сервисной поддержкой.",
  },
  {
    q: "Вы помогаете с выбором?",
    a: "Обязательно. Инженер бесплатно подбирает систему под площадь комнаты, расстановку мебели и ваш стиль прослушивания — чтобы вы не переплачивали за лишнее.",
  },
  {
    q: "Доставляете в регионы?",
    a: "Да, доставляем по всей России. В крупных городах возможна установка и калибровка звука нашими специалистами.",
  },
];

export const stats = [
  { value: "12", suffix: " лет", label: "на рынке Hi-Fi" },
  { value: "3500", suffix: "+", label: "довольных клиентов" },
  { value: "100", suffix: "%", label: "оригинальное оборудование" },
  { value: "30", suffix: " мин", label: "среднее время ответа" },
];
