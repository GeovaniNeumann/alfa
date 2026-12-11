import { ArrowRight, CircleCheck, Server, ShieldCheck, Headset, Wifi, Activity } from 'lucide-react'
import { WhatsAppIcon } from '../components/icons'
import { whatsappLink } from '../config/site'

const highlights = ['Atendimento remoto e presencial', 'Resposta rápida aos chamados', 'Planos sob medida']

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-slate-950 pt-32 pb-24 text-white sm:pt-40 lg:pt-48 lg:pb-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950" />
      <div className="absolute top-0 right-1/4 -z-10 h-[30rem] w-[30rem] rounded-full bg-brand-blue/10 blur-[120px]" />
      
      {/* Grid mais equilibrado: 2 colunas iguais, gap menor */}
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        
        {/* Texto com limite de largura para não esticar */}
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wider text-slate-300 uppercase backdrop-blur-md">
            <span className="flex size-2 rounded-full bg-brand-teal shadow-[0_0_8px_rgba(20,184,166,0.8)]" />
            Soluções de TI Corporativas
          </div>

          {/* Fonte ajustada: máximo de 3.75rem em vez de 4.5rem */}
          <h1 className="mt-8 text-[clamp(2.5rem,4vw,3.75rem)] leading-[1.1] font-bold tracking-tight text-white">
            Tecnologia que mantém sua empresa <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-blue">funcionando e crescendo</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-400">
            Suporte técnico, manutenção, redes, segurança e desenvolvimento de sistemas. Cuidamos da sua infraestrutura para você focar no seu negócio.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contato"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-brand-blue px-8 py-4 text-sm font-semibold text-white shadow-[0_0_20px_rgba(37,99,235,0.2)] transition-all hover:bg-blue-600 hover:shadow-[0_0_25px_rgba(37,99,235,0.4)]"
            >
              Solicitar orçamento grátis
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={whatsappLink('Olá! Vim pelo site da Alfabyte e gostaria de um atendimento.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/10"
            >
              <WhatsAppIcon size={18} className="text-brand-teal" />
              Falar no WhatsApp
            </a>
          </div>

          <ul className="mt-10 flex flex-col gap-3 text-sm font-medium text-slate-400 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2">
                <CircleCheck size={16} className="shrink-0 text-brand-teal" />
                {h}
              </li>
            ))}
          </ul>
        </div>

        {/* Interface de Monitoramento - Alinhada à direita, mas com tamanho controlado */}
        <div className="relative mx-auto w-full max-w-lg lg:mx-0 lg:max-w-none lg:justify-self-end" aria-hidden>
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-brand-teal/20 to-brand-blue/20 opacity-50 blur-lg" />
          
          <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0A0F1C] shadow-2xl w-full max-w-[500px]">
            {/* Topbar do App */}
            <div className="flex items-center justify-between border-b border-white/5 bg-white/[0.02] px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="size-2.5 rounded-full bg-slate-700" />
                  <div className="size-2.5 rounded-full bg-slate-700" />
                  <div className="size-2.5 rounded-full bg-slate-700" />
                </div>
                <span className="ml-2 text-xs font-medium text-slate-500">alfabyte.monitor</span>
              </div>
              <div className="flex items-center gap-1.5 rounded bg-emerald-500/10 px-2 py-1 text-[10px] font-bold tracking-wider text-emerald-400 uppercase">
                <Activity size={12} />
                Online
              </div>
            </div>

            <div className="p-6">
              <div className="mb-6 flex items-end justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Status da Infraestrutura</p>
                  <p className="mt-1 text-xl font-semibold text-white">Tudo operacional</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider">Uptime</p>
                  <p className="text-sm font-bold text-brand-teal">99.9%</p>
                </div>
              </div>

              <div className="space-y-2">
                <StatusRow icon={<Server size={16} />} label="Servidores Cloud" value="Estável" />
                <StatusRow icon={<ShieldCheck size={16} />} label="Backup Diário" value="Concluído" />
                <StatusRow icon={<Wifi size={16} />} label="Rede e Firewall" value="Protegido" />
                <StatusRow icon={<Headset size={16} />} label="Fila de Chamados" value="0 Pendentes" />
              </div>

              <div className="mt-6 rounded-lg border border-white/5 bg-white/[0.02] p-4">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Tráfego de Rede (24h)</span>
                  <span className="text-slate-300">Normal</span>
                </div>
                <div className="mt-4 flex h-10 items-end gap-1">
                  {[40, 70, 45, 90, 65, 80, 50, 85, 60, 75, 55, 95, 70, 85, 60].map((h, i) => (
                    <div key={i} className="flex-1 rounded-t-sm bg-brand-blue/40" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </section>
  )
}

function StatusRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-md border border-white/5 bg-white/[0.01] px-3 py-2.5">
      <div className="flex items-center gap-3">
        <span className="text-slate-400">{icon}</span>
        <span className="text-xs font-medium text-slate-300">{label}</span>
      </div>
      <span className="text-[11px] font-semibold text-slate-500">{value}</span>
    </div>
  )
}