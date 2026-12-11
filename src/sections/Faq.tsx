import { ChevronDown, MessageCircle } from 'lucide-react'
import { faqs } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-titulo" className="bg-slate-50 py-24 lg:py-32 border-t border-slate-200">
      <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="faq-titulo"
            eyebrow="Perguntas frequentes"
            title={
              <>
                Ficou com alguma <span className="text-brand-blue">dúvida?</span>
              </>
            }
            subtitle="Reunimos as perguntas mais comuns sobre nossos serviços."
          />
          <a
            href="#contato"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white border border-slate-200 px-6 py-3 text-sm font-semibold text-ink shadow-sm transition hover:border-brand-blue/30 hover:text-brand-blue"
          >
            <MessageCircle size={18} className="text-brand-blue" />
            Enviar minha pergunta
          </a>
        </div>

        <div className="divide-y divide-slate-200 border-t border-slate-200">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              name="faq"
              open={i === 0}
              className="group py-2"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
                <h3 className="text-base font-semibold text-ink group-hover:text-brand-blue transition-colors">{f.q}</h3>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white border border-slate-200 text-slate-400 transition-transform group-open:rotate-180 group-open:border-brand-blue group-open:bg-brand-blue group-open:text-white">
                  <ChevronDown size={16} />
                </span>
              </summary>
              <p className="pb-6 pr-12 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}