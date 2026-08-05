"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { cn } from "@/lib/utils";
import { Send, CheckCircle2 } from "lucide-react";

const categoryValues = [
  "automobiles",
  "autoParts",
  "hvac",
  "services",
  "other",
] as const;

type FormData = {
  name: string;
  email: string;
  phone?: string;
  category: (typeof categoryValues)[number];
  message: string;
};

type ContactFormProps = {
  className?: string;
  id?: string;
};

export function ContactForm({ className, id = "contact" }: ContactFormProps) {
  const t = useTranslations("form");
  const [submitted, setSubmitted] = useState(false);

  const schema = z.object({
    name: z.string().min(1, t("errors.nameRequired")),
    email: z.string().email(t("errors.emailInvalid")),
    phone: z.string().optional(),
    category: z.enum(categoryValues, {
      message: t("errors.categoryRequired"),
    }),
    message: z.string().min(1, t("errors.messageRequired")),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { category: "services" },
  });

  const onSubmit = async (data: FormData) => {
    const mailto = `mailto:hkznobbs@gmail.com?subject=${encodeURIComponent(
      `[Kupez Trade RFQ] ${data.name} — ${data.category}`
    )}&body=${encodeURIComponent(
      `Name/Company: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone ?? "—"}\nCategory: ${data.category}\n\n${data.message}`
    )}`;
    window.location.href = mailto;
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  const inputClass =
    "w-full rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-gold/60 focus:outline-none focus:ring-1 focus:ring-gold/40";

  return (
    <form
      id={id}
      onSubmit={handleSubmit(onSubmit)}
      className={cn("space-y-5", className)}
    >
      {submitted && (
        <div className="flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          {t("success")}
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-700">
            {t("name")}
          </label>
          <input
            id="name"
            {...register("name")}
            placeholder={t("namePlaceholder")}
            className={cn(inputClass, errors.name && "border-red-400")}
          />
          {errors.name && (
            <div className="mt-1 text-xs text-red-600">{errors.name.message}</div>
          )}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
            {t("email")}
          </label>
          <input
            id="email"
            type="email"
            {...register("email")}
            placeholder={t("emailPlaceholder")}
            className={cn(inputClass, errors.email && "border-red-400")}
          />
          {errors.email && (
            <div className="mt-1 text-xs text-red-600">{errors.email.message}</div>
          )}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-slate-700">
            {t("phone")}
          </label>
          <input
            id="phone"
            {...register("phone")}
            placeholder={t("phonePlaceholder")}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="category" className="mb-1.5 block text-sm font-medium text-slate-700">
            {t("category")}
          </label>
          <select
            id="category"
            {...register("category")}
            className={cn(inputClass, errors.category && "border-red-400")}
          >
            <option value="">{t("categoryPlaceholder")}</option>
            {categoryValues.map((val) => (
              <option key={val} value={val}>
                {t(`categories.${val}`)}
              </option>
            ))}
          </select>
          {errors.category && (
            <div className="mt-1 text-xs text-red-600">{errors.category.message}</div>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-700">
          {t("message")}
        </label>
        <textarea
          id="message"
          rows={4}
          {...register("message")}
          placeholder={t("messagePlaceholder")}
          className={cn(inputClass, "resize-none", errors.message && "border-red-400")}
        />
        {errors.message && (
          <div className="mt-1 text-xs text-red-600">{errors.message.message}</div>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full md:w-auto"
      >
        <Send className="mr-2 h-4 w-4" />
        {isSubmitting ? t("submitting") : t("submit")}
      </button>
    </form>
  );
}
