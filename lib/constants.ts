export const COMPANY = {
  name: {
    zh: "库佩兹商贸",
    en: "Kupez Trade",
    ru: "ООО Купец Трейд",
  },
  fullName: "库佩兹商贸 / Kupez Trade / ООО Купец Трейд",
} as const;

export const CONTACT = {
  hours: "Пн–Пт, 09:00–19:00 (МСК)",
  emails: {
    commercial: {
      email: "ig@kupez.company",
      key: "commercial" as const,
    },
    suppliers: {
      email: "kjim@kupez.company",
      key: "suppliers" as const,
    },
    press: {
      email: "hkznobbs@gmail.com",
      key: "press" as const,
    },
  },
  telegram: {
    community: {
      url: "https://t.me/+ZR8qv-d1C5YyYWZi",
    },
  },
} as const;

export const OFFICES = {
  china: {
    city: "Nanjing",
    province: "Jiangsu Province",
    country: "China",
  },
  russia: {
    city: "Moscow",
    entity: "ООО Купец Трейд",
    country: "Russia",
  },
} as const;

export type FormCategory = "consulting" | "supplierVerification" | "customsNds" | "press";

export function getFormRecipientEmail(category: FormCategory): string {
  switch (category) {
    case "consulting":
    case "customsNds":
      return CONTACT.emails.commercial.email;
    case "supplierVerification":
      return CONTACT.emails.suppliers.email;
    case "press":
      return CONTACT.emails.press.email;
  }
}
