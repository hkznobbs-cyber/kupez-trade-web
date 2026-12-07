"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslations } from "next-intl";
import { FORM_CATEGORIES, getFormRecipientEmail, type FormCategory } from "@/lib/constants";

const field =
  "w-full border-b border-ink/25 bg-transparent py-3 text-[15px] text-ink outline-none transition-colors duration-500 ease-out-expo placeholder:text-ink-muted/80 focus:border-gold";

const categories = [...FORM_CATEGORIES] as [FormCategory, ...FormCategory[]];

export function ContactForm() {
  const t = useTranslations("contact.form");
  const [opened, setOpened] = useState(false);

  const schema = z.object({
    name: z.string().trim().min(1, t("errors.name")),
    email: z.string().trim().email(t("errors.email")),
    category: z.enum(categories),
    message: z.string().trim().min(1, t("errors.message")),
  });

  type FormData = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { category: "consulting", name: "", email: "", message: "" },
  });

  const onSubmit = (data: FormData) => {
    const recipient = getFormRecipientEmail(data.category);
    const topic = t(`categories.${data.category}`);
    const mailto = `mailto:${recipient}?subject=${encodeURIComponent(
      `[${t("subjectBrand")}] ${topic} — ${data.name}`
    )}&body=${encodeURIComponent(
      `${t("name")}: ${data.name}\n${t("email")}: ${data.email}\n${t("category")}: ${topic}\n\n${data.message}`
    )}`;
    window.location.href = mailto;
    setOpened(true);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-8">
      {opened ? (
        <p role="status" className="label text-gold">
          {t("success")}
        </p>
      ) : null}
      <div className="grid gap-8 md:grid-cols-2">
        <label className="block">
          <span className="label text-ink-muted">{t("name")}</span>
          <input {...register("name")} placeholder={t("namePlaceholder")} className={field} aria-invalid={Boolean(errors.name)} />
          {errors.name ? <span className="mt-2 block text-[13px] text-ink">{errors.name.message}</span> : null}
        </label>
        <label className="block">
          <span className="label text-ink-muted">{t("email")}</span>
          <input
            {...register("email")}
            type="email"
            autoComplete="email"
            placeholder={t("emailPlaceholder")}
            className={field}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email ? <span className="mt-2 block text-[13px] text-ink">{errors.email.message}</span> : null}
        </label>
      </div>
      <label className="block">
        <span className="label text-ink-muted">{t("category")}</span>
        <select {...register("category")} className={field}>
          {FORM_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {t(`categories.${category}`)}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="label text-ink-muted">{t("message")}</span>
        <textarea
          {...register("message")}
          rows={5}
          placeholder={t("messagePlaceholder")}
          className={`${field} resize-y`}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message ? <span className="mt-2 block text-[13px] text-ink">{errors.message.message}</span> : null}
      </label>
      <div>
        <button
          type="submit"
          className="inline-flex items-center rounded-full bg-ink px-6 py-3.5 text-[15px] font-medium text-paper transition-colors duration-500 ease-out-expo hover:bg-gold hover:text-ink"
        >
          {t("submit")}
        </button>
      </div>
    </form>
  );
}
