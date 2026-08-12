"use client";

import { useTranslations } from "next-intl";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { CONTACT } from "@/lib/constants";

const emailChannels = [
  { key: "commercial" as const, email: CONTACT.emails.commercial.email },
  { key: "suppliers" as const, email: CONTACT.emails.suppliers.email },
  { key: "press" as const, email: CONTACT.emails.press.email },
];

export function FooterManagers() {
  const t = useTranslations("footer");

  return (
    <ul className="space-y-1">
      {emailChannels.map(({ key, email }) => (
        <li key={key}>
          <CopyEmailButton
            email={email}
            label={t(`channels.${key}`)}
            copiedLabel={t("copied")}
          />
        </li>
      ))}
    </ul>
  );
}
