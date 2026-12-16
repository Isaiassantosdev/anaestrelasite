import Link from "next/link";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <section className="py-24">
      <Container size="small">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-wine-mid">Página não encontrada</p>
        <h1 className="mt-3 font-serif text-5xl font-medium text-wine">Este caminho não existe.</h1>
        <p className="mt-4 leading-relaxed text-[#5E5854]">
          O endereço pode ter mudado. Volte ao início ou fale pelo contato.
        </p>
        <div className="mt-8 flex gap-3">
          <Link href="/" className="inline-flex rounded-full bg-wine px-6 py-3 text-sm font-medium text-ivory">
            Início
          </Link>
          <Link href="/contato" className="inline-flex rounded-full border border-wine px-6 py-3 text-sm font-medium text-wine">
            Contato
          </Link>
        </div>
      </Container>
    </section>
  );
}
