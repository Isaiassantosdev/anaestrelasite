import type { Metadata } from "next";
import { AreaCard } from "@/components/AreaCard";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { areas } from "@/lib/areas";

export const metadata: Metadata = {
  title: "Áreas de atuação",
  description:
    "Aposentadorias, benefícios por incapacidade, BPC/LOAS, salário-maternidade, pensão por morte, planejamento previdenciário e atuação perante o INSS.",
};

export default function AreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Serviços"
        title="Áreas de atuação"
        lede="Orientação jurídica em todas as etapas da vida previdenciária, do planejamento ao acompanhamento administrativo e judicial."
        crumb={[
          { href: "/", label: "Início" },
          { label: "Áreas de atuação" },
        ]}
      />
      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2">
            {areas.map((area) => (
              <AreaCard key={area.slug} area={area} />
            ))}
          </div>
          <p className="mx-auto mt-12 max-w-2xl text-center text-sm leading-relaxed text-[#5E5854]">
            Cada página descreve o tipo de orientação. A viabilidade do pedido depende dos requisitos legais e dos documentos do caso.
          </p>
        </Container>
      </section>
    </>
  );
}
