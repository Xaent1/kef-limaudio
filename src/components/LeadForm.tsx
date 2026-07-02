import { useState } from "react";
import Icon from "./Icon";

// Заявки уходят на почту через FormSubmit (https://formsubmit.co) — без бэкенда.
// Первая отправка активирует адрес: на почту придёт письмо со ссылкой подтверждения.
const LEAD_EMAIL = "bly19081998@gmail.com";
const ENDPOINT = `https://formsubmit.co/ajax/${LEAD_EMAIL}`;

type LeadFormProps = {
  compact?: boolean;
  defaultProduct?: string;
};

type Status = "idle" | "sending" | "ok" | "error";

export default function LeadForm({ compact = false, defaultProduct = "" }: LeadFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    product: defaultProduct,
    comment: "",
  });

  const update =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          Имя: form.name,
          Телефон: form.phone,
          Модель: form.product || "не указана",
          Комментарий: form.comment || "—",
          _subject: "Новая заявка с сайта KEF × Limaudio",
          _template: "table",
        }),
      });
      const data = await res.json().catch(() => null);
      const ok = res.ok && (data?.success === true || data?.success === "true");
      if (ok) {
        setStatus("ok");
        setForm({ name: "", phone: "", product: defaultProduct, comment: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "ok") {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-brand-pattern bg-white/[0.03] p-10 text-center">
        <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-white text-brand-black">
          <Icon name="check" className="h-7 w-7" />
        </span>
        <h3 className="heading-tracked text-xl text-brand-white">Заявка отправлена</h3>
        <p className="mt-3 max-w-sm font-body text-brand-gray">
          Специалист Limaudio свяжется с вами в течение 30 минут и назовёт актуальную цену.
        </p>
      </div>
    );
  }

  const field =
    "w-full rounded-lg border border-brand-pattern bg-black/40 px-4 py-3.5 font-body text-brand-white placeholder:text-brand-gray/60 outline-none transition focus:border-brand-white/70 focus:ring-1 focus:ring-white/20";

  return (
    <form
      onSubmit={handleSubmit}
      className={
        compact
          ? "grid gap-4"
          : "grid gap-4 rounded-2xl border border-brand-pattern bg-white/[0.03] p-6 backdrop-blur-sm sm:p-8"
      }
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <input required value={form.name} onChange={update("name")} placeholder="Ваше имя" className={field} />
        <input
          required
          type="tel"
          value={form.phone}
          onChange={update("phone")}
          placeholder="Телефон"
          className={field}
        />
      </div>
      <input
        value={form.product}
        onChange={update("product")}
        placeholder="Интересующая модель (необязательно)"
        className={field}
      />
      <textarea
        value={form.comment}
        onChange={update("comment")}
        placeholder="Комментарий"
        rows={3}
        className={`${field} resize-none`}
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="group inline-flex items-center justify-center gap-2 rounded-lg bg-brand-white px-6 py-4 font-heading text-sm font-semibold uppercase tracking-[0.2em] text-brand-black transition hover:bg-brand-gray disabled:opacity-60"
      >
        {status === "sending" ? "Отправляем…" : "Узнать цену"}
        {status !== "sending" && (
          <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        )}
      </button>
      {status === "error" && (
        <p className="font-body text-sm text-red-400">
          Не удалось отправить. Позвоните нам или попробуйте ещё раз.
        </p>
      )}
      <p className="font-body text-xs text-brand-gray/70">
        Нажимая кнопку, вы соглашаетесь с обработкой персональных данных.
      </p>
    </form>
  );
}
