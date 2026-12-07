export const CONTACT = {
  emails: {
    commercial: "ig@kupez.company",
    suppliers: "kjim@kupez.company",
  },
  telegram: "https://t.me/+ZR8qv-d1C5YyYWZi",
} as const;

export const BASES = {
  china: {
    timeZone: "Asia/Shanghai",
    coords: "32.06° N · 118.80° E",
  },
  russia: {
    timeZone: "Europe/Moscow",
    coords: "55.76° N · 37.62° E",
  },
} as const;

export const FORM_CATEGORIES = ["consulting", "supplierVerification", "customsNds"] as const;
export type FormCategory = (typeof FORM_CATEGORIES)[number];

export function getFormRecipientEmail(category: FormCategory): string {
  return category === "supplierVerification" ? CONTACT.emails.suppliers : CONTACT.emails.commercial;
}

export const SECTIONS = ["services", "risks", "process", "bases", "contact"] as const;
