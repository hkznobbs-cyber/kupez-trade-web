"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { cn } from "@/lib/utils";
import { Send, CheckCircle2 } from "lucide-react";
import { getFormRecipientEmail, type FormCategory } from "@/lib/constants";

const categoryValues = [
  "consulting",
  "supplierVerification",
  "customsNds",
  "press",
] as const satisfies readonly FormCategory[];

type FormData = {
  name: string;
  email: string;
  phone?: string;
  category: FormCategory;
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
    defaultValues: { category: "consulting" },
  });

  const onSubmit = async (data: FormData) => {
    const recipient = getFormRecipientEmail(data.category);
    const topic = t(`categories.${data.category}`);
    const mailto = `mailto:${recipient}?subject=${encodeURIComponent(
      `[${t("mailSubjectBrand")}] ${topic} - ${data.name}`
    )}&body=${encodeURIComponent(
      `${t("name")}: ${data.name}\n${t("email")}: ${data.email}\n${t("phone")}: ${data.phone ?? "-"}\n${t("category")}: ${topic}\n\n${data.message}`
    )}`;
    window.location.href = mailto;
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  const inputClass =
    "w-full rounded-xl border border-zinc-800/80 bg-zinc-900/40 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 transition-all duration-200 ease-out focus:border-emerald-400/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/15";

  return (
    <form
      id={id}
      onSubmit={handleSubmit(onSubmit)}
      className={cn("space-y-5", className)}
    >
      {submitted && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/[0.08] px-4 py-3 text-sm text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          {t("success")}
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="mb-1.5 block text-sm font-medium text-zinc-300">
            {t("name")}
          </label>
          <input
            id={`${id}-name`}
            {...register("name")}
            placeholder={t("namePlaceholder")}
            className={cn(inputClass, errors.name && "border-red-400")}
          />
          {errors.name && (
            <div className="mt-1 text-xs text-red-400">{errors.name.message}</div>
          )}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="mb-1.5 block text-sm font-medium text-zinc-300">
            {t("email")}
          </label>
          <input
            id={`${id}-email`}
            type="email"
            {...register("email")}
            placeholder={t("emailPlaceholder")}
            className={cn(inputClass, errors.email && "border-red-400")}
          />
          {errors.email && (
            <div className="mt-1 text-xs text-red-400">{errors.email.message}</div>
          )}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor={`${id}-phone`} className="mb-1.5 block text-sm font-medium text-zinc-300">
            {t("phone")}
          </label>
          <input
            id={`${id}-phone`}
            {...register("phone")}
            placeholder={t("phonePlaceholder")}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={`${id}-category`} className="mb-1.5 block text-sm font-medium text-zinc-300">
            {t("category")}
          </label>
          <select
            id={`${id}-category`}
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
            <div className="mt-1 text-xs text-red-400">{errors.category.message}</div>
          )}
        </div>
      </div>

      <div>
        <label htmlFor={`${id}-message`} className="mb-1.5 block text-sm font-medium text-zinc-300">
          {t("message")}
        </label>
        <textarea
          id={`${id}-message`}
          rows={4}
          {...register("message")}
          placeholder={t("messagePlaceholder")}
          className={cn(inputClass, "resize-none", errors.message && "border-red-400")}
        />
        {errors.message && (
          <div className="mt-1 text-xs text-red-400">{errors.message.message}</div>
        )}
      </div>

      <button type="submit" disabled={isSubmitting} className="button-signal w-full disabled:cursor-not-allowed disabled:opacity-60 md:w-auto">
        <Send className="mr-2 h-4 w-4" />
        {isSubmitting ? t("submitting") : t("submit")}
      </button>
    </form>
  );
}
