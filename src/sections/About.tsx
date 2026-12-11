import { CircleCheck, Wrench, Network, CodeXml, ShieldCheck } from 'lucide-react'
import { steps } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'

const areas = [
  { icon: Wrench, title: 'Suporte e manutenção' },
  { icon: Network, title: 'Redes e infraestrutura' },
  { icon: CodeXml, title: 'Sistemas e sites' },
  { icon: ShieldCheck, title: 'Segurança e backup' },
]

const commitments = [
  'Linguagem simples, sem "tecniquês"',
  'Tudo documentado e transparente',
  'Soluções que cabem no seu orçamento',
  'Foco em prevenção, não só em conserto',
]

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="bg-slate-50 py-24 lg:py-32 overflow-hidden">
      <div className="container-site grid items-start gap-16 lg:grid-cols-2 lg:gap-24">
        <div>
          <SectionHeading
            id="sobre-titulo"
            eyebrow="Sobre a Alfabyte"
            title={
              <>
                Parceira de TI para quem <span className="text-brand-blue">não pode parar</span>
              </>
            }
          />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
            <p>
              A <strong className="font-semibold text-ink">Alfabyte Manutenção &amp; Sistemas</strong> nasceu para
              simplificar a tecnologia das empresas. Unimos o suporte técnico do dia a dia com o desenvolvimento de
              sistemas e sites, para que sua empresa tenha um único parceiro cuidando de toda a TI.
            </p>
            <p>
              Acreditamos que tecnologia boa é a que funciona sem dar dor de cabeça. Por isso atuamos de forma preventiva,
              explicamos cada etapa com clareza e criamos soluções do tamanho da sua necessidade.
            </p>
          </div>
          
          <ul className="mt-10 space-y-4">
            {commitments.map((c) => (
              <li key={c} className="flex items-start gap-3 text-sm font-medium text-slate-700">
                <CircleCheck size={20} className="mt-0.5 shrink-0 text-brand-teal" />
                {c}
              </li>
            ))}
          </ul>
        </div>

        {/* Bento Grid de Áreas e Processos */}
        <div className="grid gap-4 sm:grid-cols-2">
          {areas.map((a) => (
            <div key={a.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <a.icon size={24} className="text-brand-blue" />
              <p className="mt-4 text-sm font-bold text-ink">{a.title}</p>
            </div>
          ))}
          <div className="sm:col-span-2 rounded-2xl bg-slate-900 p-8 text-white">
            <h3 className="text-lg font-bold">Como trabalhamos</h3>
            <ol className="mt-6 grid gap-6 sm:grid-cols-2">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <span className="text-xs font-bold text-brand-teal">0{i + 1}</span>
                  <p className="mt-1 text-sm font-semibold">{s.title}</p>
                  <p className="mt-1 text-xs text-slate-400 leading-relaxed">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}