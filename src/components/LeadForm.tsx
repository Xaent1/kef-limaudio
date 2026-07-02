import { useState } from "react";

type LeadFormProps = {
  variant?: "section" | "inline";
  defaultProduct?: string;
};

export default function LeadForm({ variant = "section", defaultProduct = "" }: LeadFormProps) {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    product: defaultProduct,
    comment: "",
  });

  const update = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // В реальном проекте — отправка на backend / Telegram-бот / почту
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-2xl border border-brand-pattern bg-white/[0.03] p-10 text-center">
        <h3 className="heading-tracked text-xl text-brand-white">Заявка принята</h3>
        <p className="mt-3 font-body text-brand-gray">
          Наш специалист свяжется с вами в течение 30 минут и назовёт актуальную цену.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`grid gap-4 ${variant === "inline" ? "" : "rounded-2xl border border-brand-pattern bg-white/[0.03] p-6 sm:p-8"}`}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          required
          value={form.name}
          onChange={update("name")}
          placeholder="Ваше имя"
          className="rounded-lg border border-brand-pattern bg-black/40 px-4 py-3.5 font-body text-brand-white placeholder:text-brand-gray/60 outline-none transition focus:border-brand-gray"
        />
        <input
          required
          type="tel"
          value={form.phone}
          onChange={update("phone")}
          placeholder="Телефон"
          className="rounded-lg border border-brand-pattern bg-black/40 px-4 py-3.5 font-body text-brand-white placeholder:text-brand-gray/60 outline-none transition focus:border-brand-gray"
        />
      </div>
      <input
        value={form.product}
        onChange={update("product")}
        placeholder="Интересующая модель (необязательно)"
        className="rounded-lg border border-brand-pattern bg-black/40 px-4 py-3.5 font-body text-brand-white placeholder:text-brand-gray/60 outline-none transition focus:border-brand-gray"
      />
      <textarea
        value={form.comment}
        onChange={update("comment")}
        placeholder="Комментарий"
        rows={3}
        className="resize-none rounded-lg border border-brand-pattern bg-black/40 px-4 py-3.5 font-body text-brand-white placeholder:text-brand-gray/60 outline-none transition focus:border-brand-gray"
      />
      <button
        type="submit"
        className="group relative overflow-hidden rounded-lg bg-brand-white px-6 py-4 font-heading text-sm font-semibold uppercase tracking-[0.2em] text-brand-black transition hover:bg-brand-gray"
      >
        Узнать цену
      </button>
      <p className="font-body text-xs text-brand-gray/70">
        Нажимая кнопку, вы соглашаетесь с обработкой персональных данных.
      </p>
    </form>
  );
}
