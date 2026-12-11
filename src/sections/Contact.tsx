import { useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Mail, Clock, MapPin, Send, CircleCheck, Lock, ChevronDown } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { WhatsAppIcon, InstagramIcon, FacebookIcon } from '../components/icons'
import { site, whatsappLink } from '../config/site'
import { contactSchema, buildWhatsAppMessage, formatPhone, serviceOptions, priorityOptions, LIMITS, type ContactField } from '../lib/contact'

type Errors = Partial<Record<ContactField, string>>
const COOLDOWN_MS = 10_000

export function Contact() {
  const uid = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [phone, setPhone] = useState('')
  const [msgLen, setMsgLen] = useState(0)
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)
  const lastSubmit = useRef(0)
  const mountedAt = useRef(Date.now())

  const fid = (f: string) => `${uid}-${f}`

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    if (String(fd.get('website') ?? '') !== '' || Date.now() - mountedAt.current < 2500) return
    if (Date.now() - lastSubmit.current < COOLDOWN_MS) return

    const result = contactSchema.safeParse({
      name: String(fd.get('name') ?? ''),
      company: String(fd.get('company') ?? ''),
      phone: String(fd.get('phone') ?? ''),
      email: String(fd.get('email') ?? ''),
      service: String(fd.get('service') ?? ''),
      priority: String(fd.get('priority') ?? 'Normal'),
      message: String(fd.get('message') ?? ''),
      consent: fd.get('consent') === 'on',
    })

    if (!result.success) {
      const next: Errors = {}
      for (const issue of result.error.issues) {
        const key = issue.path[0] as ContactField
        if (key && !next[key]) next[key] = issue.message
      }
      setErrors(next)
      const first = Object.keys(next)[0]
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }

    setErrors({})
    setBusy(true)
    lastSubmit.current = Date.now()
    const url = whatsappLink(buildWhatsAppMessage(result.data))
    const win = window.open(url, '_blank')
    if (win) win.opener = null
    else window.location.href = url

    setSent(true)
    formRef.current?.reset()
    setPhone('')
    setMsgLen(0)
    window.setTimeout(() => setBusy(false), COOLDOWN_MS)
  }

  const clearError = (f: ContactField) => errors[f] && setErrors((p) => ({ ...p, [f]: undefined }))

  return (
    <section id="contato" className="bg-white py-24 lg:py-32">
      <div className="container-site grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
        {/* Lado Esquerdo - Info */}
        <div>
          <SectionHeading
            eyebrow="Contato"
            title={
              <>
                Vamos conversar sobre a <span className="text-brand-blue">TI da sua empresa?</span>
              </>
            }
            subtitle="Preencha o formulário e sua mensagem chega pronta no nosso WhatsApp."
          />

          <ul className="mt-10 space-y-6">
            <InfoItem icon={<Mail size={20} />} label="E-mail">
              <a href={`mailto:${site.email}`} className="hover:text-brand-blue transition-colors">{site.email}</a>
            </InfoItem>
            <InfoItem icon={<WhatsAppIcon size={20} />} label="WhatsApp">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-brand-blue transition-colors">{site.whatsappDisplay}</a>
            </InfoItem>
            <InfoItem icon={<Clock size={20} />} label="Horário">
              {site.hours.label}
            </InfoItem>
            <InfoItem icon={<MapPin size={20} />} label="Localização">
              {site.address.defined ? `${site.address.city}/${site.address.state}` : 'Atendimento remoto · Endereço em breve'}
            </InfoItem>
          </ul>

          <div className="mt-10 flex items-center gap-4 border-t border-slate-100 pt-8">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Siga a Alfabyte</span>
            <div className="flex gap-2">
              <SocialLink href={site.social.instagram} label="Instagram"><InstagramIcon size={18} /></SocialLink>
              <SocialLink href={site.social.facebook} label="Facebook"><FacebookIcon size={18} /></SocialLink>
            </div>
          </div>
        </div>

        {/* Lado Direito - Formulário */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 sm:p-10">
          {sent && (
            <div role="status" className="mb-8 flex gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-emerald-800">
              <CircleCheck size={20} className="mt-0.5 shrink-0" />
              <p className="text-sm">
                <strong className="font-semibold">Tudo certo!</strong> Abrimos o WhatsApp com sua mensagem.
              </p>
            </div>
          )}

          <form ref={formRef} onSubmit={onSubmit} noValidate>
            <div className="absolute -left-[9999px]" aria-hidden>
              <input name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field id={fid('name')} label="Nome completo" required error={errors.name}>
                <input id={fid('name')} name="name" type="text" placeholder="Seu nome" onInput={() => clearError('name')} className={inputCls(errors.name)} />
              </Field>
              <Field id={fid('company')} label="Empresa" error={errors.company}>
                <input id={fid('company')} name="company" type="text" placeholder="Nome da empresa" onInput={() => clearError('company')} className={inputCls(errors.company)} />
              </Field>
              <Field id={fid('phone')} label="WhatsApp" required error={errors.phone}>
                <input id={fid('phone')} name="phone" type="tel" placeholder="(00) 00000-0000" value={phone} onChange={(e) => { setPhone(formatPhone(e.target.value)); clearError('phone') }} className={inputCls(errors.phone)} />
              </Field>
              <Field id={fid('email')} label="E-mail" error={errors.email}>
                <input id={fid('email')} name="email" type="email" placeholder="voce@empresa.com.br" onInput={() => clearError('email')} className={inputCls(errors.email)} />
              </Field>
              <Field id={fid('service')} label="Serviço de interesse" required error={errors.service} className="sm:col-span-2">
                <div className="relative">
                  <select id={fid('service')} name="service" defaultValue="" onChange={() => clearError('service')} className={`${inputCls(errors.service)} appearance-none`}>
                    <option value="" disabled>Selecione uma opção</option>
                    {serviceOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                  <ChevronDown size={18} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-slate-400" />
                </div>
              </Field>
              <Field id={fid('message')} label="Como podemos ajudar?" required error={errors.message} className="sm:col-span-2">
                <textarea id={fid('message')} name="message" rows={4} placeholder="Descreva sua necessidade..." onInput={(e) => { setMsgLen(e.currentTarget.value.length); clearError('message') }} className={`${inputCls(errors.message)} min-h-[120px] resize-y`} />
              </Field>
            </div>

            <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm text-slate-500">
              <input type="checkbox" name="consent" onChange={() => clearError('consent')} className="mt-1 size-4 rounded border-slate-300 text-brand-blue focus:ring-brand-blue" />
              <span>Concordo com a <a href="/politica-de-privacidade" className="font-semibold text-ink hover:underline">Política de Privacidade</a>.</span>
            </label>
            {errors.consent && <p className="mt-1 text-xs text-red-500">{errors.consent}</p>}

            <button type="submit" disabled={busy} className="mt-8 w-full rounded-lg bg-brand-blue px-6 py-4 text-sm font-bold text-white shadow-sm transition hover:bg-blue-600 disabled:opacity-70">
              {busy ? 'Processando...' : 'Enviar mensagem via WhatsApp'}
            </button>
            
            <p className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400">
              <Lock size={12} /> Seus dados estão seguros e não são armazenados.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

function inputCls(error?: string) {
  return `w-full rounded-lg border bg-white px-4 py-3 text-sm text-ink placeholder:text-slate-400 transition focus:outline-none focus:ring-2 ${
    error ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-slate-200 focus:border-brand-blue focus:ring-brand-blue/20'
  }`
}

function Field({ id, label, required, error, className = '', children }: { id: string, label: string, required?: boolean, error?: string, className?: string, children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-xs font-bold text-ink uppercase tracking-wider">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  )
}

function InfoItem({ icon, label, children }: { icon: ReactNode, label: string, children: ReactNode }) {
  return (
    <li className="flex items-center gap-4">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-brand-blue shadow-sm">
        {icon}
      </div>
      <div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{label}</p>
        <p className="text-sm font-medium text-ink">{children}</p>
      </div>
    </li>
  )
}

function SocialLink({ href, label, children }: { href: string, label: string, children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex size-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:border-brand-blue hover:text-brand-blue">
      {children}
    </a>
  )
}