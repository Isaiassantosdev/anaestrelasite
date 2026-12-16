"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

export type FormField =
  | {
      name: string;
      label: string;
      type: "text" | "email" | "tel" | "date";
      required?: boolean;
      autoComplete?: string;
      maxLength?: number;
    }
  | {
      name: string;
      label: string;
      type: "textarea";
      required?: boolean;
      maxLength?: number;
    }
  | {
      name: string;
      label: string;
      type: "select";
      required?: boolean;
      options: { value: string; label: string }[];
    };

export function EmailForm({
  subject,
  intro,
  fields,
  submitLabel,
}: {
  subject: string;
  intro?: string;
  fields: FormField[];
  submitLabel: string;
}) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (String(data.get("empresa") || "").trim()) return;

    const nextErrors: Record<string, string> = {};
    const lines: string[] = [];

    for (const field of fields) {
      const value = String(data.get(field.name) || "").trim();
      if (field.required && !value) {
        nextErrors[field.name] = "Preencha este campo.";
      } else if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        nextErrors[field.name] = "Informe um e-mail válido.";
      } else if (field.type === "tel" && value && value.replace(/\D/g, "").length < 10) {
        nextErrors[field.name] = "Informe um telefone com DDD.";
      }
      if (value) lines.push(`${field.label}: ${value}`);
    }

    if (!data.get("consent")) {
      nextErrors.consent = "Para enviar, autorize o uso dos dados apenas para o retorno.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setSent(false);
      return;
    }

    const href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    window.location.href = href;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative rounded-[1.5rem] bg-white p-6 shadow-card md:p-8">
      {intro ? <p className="mb-6 text-sm leading-relaxed text-[#5E5854]">{intro}</p> : null}
      <div className="grid gap-5">
        {fields.map((field) => (
          <label key={field.name} className="block text-sm">
            <span className="mb-2 block font-medium text-ink">
              {field.label}
              {field.required ? <span className="text-wine"> *</span> : null}
            </span>
            {field.type === "textarea" ? (
              <textarea
                name={field.name}
                rows={5}
                maxLength={field.maxLength ?? 1200}
                aria-invalid={Boolean(errors[field.name])}
                className="field"
              />
            ) : field.type === "select" ? (
              <select
                name={field.name}
                defaultValue=""
                aria-invalid={Boolean(errors[field.name])}
                className="field"
              >
                <option value="">Selecione</option>
                {field.options.map((option) => (
                  <option key={option.value} value={option.label}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                name={field.name}
                type={field.type}
                autoComplete={field.autoComplete}
                maxLength={field.maxLength}
                aria-invalid={Boolean(errors[field.name])}
                className="field"
              />
            )}
            {errors[field.name] ? <span className="mt-1 block text-sm text-wine">{errors[field.name]}</span> : null}
          </label>
        ))}
      </div>

      <label className="mt-5 flex items-start gap-3 text-sm leading-relaxed text-[#5E5854]">
        <input name="consent" type="checkbox" className="mt-1 h-4 w-4 accent-wine" />
        <span>
          Li a{" "}
          <Link href="/privacidade" className="link text-wine">
            Política de Privacidade
          </Link>{" "}
          e autorizo o uso destes dados somente para retorno do atendimento.
        </span>
      </label>
      {errors.consent ? <p className="mt-2 text-sm text-wine">{errors.consent}</p> : null}

      <div className="absolute left-[-9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Empresa
          <input name="empresa" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex rounded-full bg-wine px-6 py-3 text-sm font-medium text-ivory transition hover:bg-wine-mid"
      >
        {submitLabel}
      </button>

      <p className="mt-4 text-xs leading-relaxed text-[#5E5854]">
        Ao enviar, seu aplicativo de e-mail abre com a mensagem para {site.email}. Este site não armazena o
        formulário. Evite detalhar dados de saúde na primeira mensagem. O envio não cria, por si só, relação
        advogado-cliente.
      </p>

      {sent ? (
        <p role="status" className="mt-4 rounded-xl bg-ivory px-4 py-3 text-sm leading-relaxed text-ink">
          Se o aplicativo de e-mail não abrir, escreva diretamente para {site.email}.
        </p>
      ) : null}
    </form>
  );
}
