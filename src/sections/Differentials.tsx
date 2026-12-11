import { differentials } from '../data/content'

export function Differentials() {
  return (
    <section aria-label="Diferenciais" className="border-b border-slate-200 bg-white">
      <div className="container-site py-10">
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {differentials.map((d) => (
            <li key={d.title} className="flex items-start gap-4">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-brand-blue border border-slate-100">
                <d.icon size={20} />
              </div>
              <div>
                <h2 className="text-sm font-bold text-ink">{d.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">{d.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}