"use client";

import { useLocale } from "next-intl";
import { usePathname } from "@/i18n/navigation";

type Props = {
  id: string;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  "aria-label"?: string;
};

/** Home-chapter anchor. Stays on the page when already home; otherwise returns there. */
export function SectionLink({ id, className, children, onClick, "aria-label": ariaLabel }: Props) {
  const locale = useLocale();
  const pathname = usePathname();
  const href = pathname === "/" ? `#${id}` : `/${locale}#${id}`;

  return (
    <a href={href} className={className} onClick={onClick} aria-label={ariaLabel}>
      {children}
    </a>
  );
}
