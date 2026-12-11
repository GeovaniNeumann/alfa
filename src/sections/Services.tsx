import { ArrowRight, Check } from 'lucide-react'
import { services } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'

export function Services() {
  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="bg-white py-24 lg:py-32">
      <div className="container-site">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <SectionHeading
            id="servicos-titulo"
            eyebrow="Nossos serviços"
            title={
              <>
                Tudo o que sua empresa precisa em <span className="text-brand-blue">tecnologia</span>
              </>
            }
            subtitle="Do suporte do dia a dia ao desenvolvimento do seu próximo sistema."
          />
          <a href="#contato" className="inline-flex items-center gap-2 text-sm font-bold text-brand-blue hover:text-brand-cyan transition-colors shrink-0">
            Ver todos os serviços <ArrowRight size={16} />
          </a>
        </div>

        <ul className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li
              key={s.title}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 transition-all hover:border-brand-blue/30 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
            >
              <div className="flex items-center gap-4">
                <div className="flex size-12 items-center justify-center rounded-lg bg-slate-50 text-slate-700 ring-1 ring-slate-100 transition-colors group-hover:bg-brand-blue group-hover:text-white group-hover:ring-brand-blue">
                  <s.icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-bold text-ink">{s.title}</h3>
              </div>
              
              <p className="mt-4 text-sm leading-relaxed text-slate-500">{s.description}</p>
              
              <ul className="mt-6 flex-1 space-y-2 border-t border-slate-100 pt-6">
                {s.items.map((it) => (
                  <li key={it} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <Check size={16} className="mt-0.5 shrink-0 text-brand-teal" />
                    {it}
                  </li>
                ))}
              </ul>
              
              <a
                href="#contato"
                className="mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 transition-colors group-hover:text-brand-blue"
              >
                Solicitar orçamento
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}