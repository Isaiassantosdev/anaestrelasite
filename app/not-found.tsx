import Link from "next/link";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <section className="py-24">
      <Container size="small">
        <p className="text-sm font-medium uppercase tracking-[0.08em] text-wine-mid">Página não encontrada</p>
        <h1 className="mt-3 font-serif text-5xl font-semibold text-wine">Este caminho não existe.</h1>
        <p className="mt-4 leading-relaxed text-muted">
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
