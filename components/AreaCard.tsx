import Link from "next/link";
import {
  Accessibility,
  Baby,
  ClipboardList,
  FileCheck2,
  FilePenLine,
  HandHeart,
  HeartPulse,
  Landmark,
  Scale,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Area, IconName } from "@/lib/areas";

const icons: Record<IconName, LucideIcon> = {
  accessibility: Accessibility,
  baby: Baby,
  "hand-heart": HandHeart,
  "heart-pulse": HeartPulse,
  landmark: Landmark,
  users: Users,
  clipboard: ClipboardList,
  scale: Scale,
  "file-pen": FilePenLine,
  "file-check": FileCheck2,
  user: UserRound,
};

export function AreaCard({ area }: { area: Area }) {
  const Icon = icons[area.icon];
  return (
    <Link
      href={`/areas/${area.slug}`}
      className="group flex h-full flex-col items-center rounded-[1.35rem] bg-white px-8 py-11 text-center shadow-card transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_44px_-28px_rgba(90,15,28,0.55)]"
    >
      <Icon className="h-8 w-8 text-wine-mid" strokeWidth={1.4} aria-hidden="true" />
      <h3 className="mt-5 font-sans text-[1.2rem] font-semibold leading-snug text-wine">{area.cardTitle}</h3>
      <p className="mt-3 max-w-xs text-base leading-relaxed text-muted">{area.summary}</p>
      <span className="mt-auto pt-8 text-base font-semibold text-wine underline decoration-wine/30 underline-offset-4">
        Saiba mais →
      </span>
    </Link>
  );
}
