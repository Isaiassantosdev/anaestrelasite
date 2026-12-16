import Image from "next/image";
import { site } from "@/lib/site";

export function Portrait() {
  return (
    <figure className="relative aspect-[4/5] min-h-[460px] overflow-hidden rounded-[2rem] bg-wine shadow-card lg:min-h-0">
      <Image
        src={site.portrait}
        alt={`${site.name}, ${site.role.toLowerCase()} previdenciarista, ${site.oab}`}
        fill
        priority
        sizes="(min-width: 1024px) 480px, 100vw"
        className="object-cover object-[center_15%]"
      />
    </figure>
  );
}
