'use client'

import * as React from 'react'
import Link from 'next/link'
import { Check, LoaderCircle } from 'lucide-react'

type FooterProps = React.ComponentProps<'footer'>

export type FooterLink = { label: string; href: string; external?: boolean }

export type FooterColumn = { title: string; links: FooterLink[] }

export type FooterOffice = { city: string; timeZone: string }

export type FooterSocial = { label: string; href: string; icon: React.ReactNode }

export type FooterStatus = { label: string; tone?: 'ok' | 'warn' | 'down' }

export type FooterNewsletter = {
  placeholder?: string
  label?: string
  buttonLabel?: string
  doneLabel?: string
  onSubscribe: (email: string) => unknown
}

export type WordmarkRevealFooterProps = FooterProps & {
  wordmark: string
  brand?: { name: string; mark?: React.ReactNode; blurb: string; email?: string }
  columns: FooterColumn[]
  status?: FooterStatus
  offices?: FooterOffice[]
  newsletter?: FooterNewsletter
  socials?: FooterSocial[]
  legal?: FooterLink[]
  legalNote?: string
  reflection?: boolean
  reveal?: 'mount' | 'inView' | 'manual'
  revealed?: boolean
  defaultRevealed?: boolean
  onRevealEnd?: () => void
  ref?: FooterProps['ref']
}

const EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)'
const EASE_IN = 'cubic-bezier(0.55, 0, 0.8, 0.4)'
export const WORDMARK_TIMING = {
  lead: 260,
  stagger: 65,
  letter: 600,
  reflection: 400,
  drop: 380,
  statusAfter: 450,
  clocksAfter: 260,
} as const
const BASE_FONT = 'clamp(64px, 16vw, 228px)'
const TONE = {
  ok: 'bg-emerald-500',
  warn: 'bg-amber-400',
  down: 'bg-red-500',
} as const

function useReducedMotion() {
  const [reduced, setReduced] = React.useState(true)
  React.useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  return reduced
}

export function formatOfficeTime(date: Date, timeZone: string) {
  try {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
      timeZone,
    }).format(date)
  } catch {
    return '--:--'
  }
}

function canAnimate(node: Element | null): node is HTMLElement {
  return !!node && typeof (node as HTMLElement).animate === 'function'
}

export function WordmarkRevealFooter({
  wordmark,
  brand,
  columns,
  status,
  offices,
  newsletter,
  socials,
  legal,
  legalNote,
  reflection = true,
  reveal = 'inView',
  revealed,
  defaultRevealed = false,
  onRevealEnd,
  className = '',
  ref,
  ...rest
}: WordmarkRevealFooterProps) {
  const reduced = useReducedMotion()
  const baseId = React.useId()
  const [localRevealed, setLocalRevealed] = React.useState(defaultRevealed)
  const isRevealed = revealed ?? localRevealed
  const controlled = revealed !== undefined
  const [lit, setLit] = React.useState(false)
  const [hover, setHover] = React.useState(-1)
  const [metrics, setMetrics] = React.useState({ descent: 0, fit: 0 })
  const [now, setNow] = React.useState(0)
  const [mailStatus, setMailStatus] = React.useState<'idle' | 'invalid' | 'sending' | 'done'>('idle')
  const rootRef = React.useRef<HTMLElement | null>(null)
  const wordmarkRef = React.useRef<HTMLDivElement | null>(null)
  const rowRef = React.useRef<HTMLDivElement | null>(null)
  const probeRef = React.useRef<HTMLSpanElement | null>(null)
  const reflectionRef = React.useRef<HTMLDivElement | null>(null)
  const letterRefs = React.useRef<(HTMLSpanElement | null)[]>([])
  const dotRef = React.useRef<HTMLSpanElement | null>(null)
  const haloRef = React.useRef<HTMLSpanElement | null>(null)
  const labelRef = React.useRef<HTMLSpanElement | null>(null)
  const officeRefs = React.useRef<(HTMLSpanElement | null)[]>([])
  const emailRef = React.useRef<HTMLInputElement | null>(null)
  const animations = React.useRef<Animation[]>([])
  const timers = React.useRef<number[]>([])
  const wasRevealed = React.useRef<boolean | null>(null)
  const onRevealEndRef = React.useRef(onRevealEnd)
  onRevealEndRef.current = onRevealEnd

  const letters = React.useMemo(() => [...wordmark], [wordmark])
  const lettersEnd =
    WORDMARK_TIMING.lead +
    Math.max(0, letters.length - 1) * WORDMARK_TIMING.stagger +
    WORDMARK_TIMING.letter

  React.useEffect(() => {
    if (controlled || reveal === 'manual') return
    if (reveal === 'mount') {
      setLocalRevealed(true)
      return
    }
    const root = rootRef.current
    if (!root || typeof IntersectionObserver === 'undefined') {
      setLocalRevealed(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const viewport = entry.rootBounds?.height ?? window.innerHeight
          if (
            entry.isIntersecting &&
            (entry.intersectionRatio >= 0.35 || entry.intersectionRect.height >= viewport * 0.35)
          ) {
            setLocalRevealed(true)
            observer.disconnect()
          }
        }
      },
      { threshold: [0, 0.2, 0.35, 0.5, 0.75, 1] },
    )
    observer.observe(root)
    return () => observer.disconnect()
  }, [controlled, reveal])

  // Measure width & baseline so long wordmarks fit and the floor line meets the glyphs cleanly.
  React.useLayoutEffect(() => {
    const wrapper = wordmarkRef.current
    const row = rowRef.current
    const probe = probeRef.current
    if (!wrapper || !row || !probe) return
    const measure = () => {
      wrapper.style.fontSize = BASE_FONT
      const available = wrapper.clientWidth
      const needed = row.scrollWidth
      const basePx = Number.parseFloat(getComputedStyle(wrapper).fontSize) || 72
      const fit =
        available > 0 && needed > available
          ? Math.max(24, Math.floor(basePx * (available / needed) * 10) / 10)
          : 0
      if (fit) wrapper.style.fontSize = `${fit}px`
      const rowBox = row.getBoundingClientRect()
      const probeBox = probe.getBoundingClientRect()
      const descent = Math.max(0, Math.round((rowBox.bottom - probeBox.top) * 10) / 10)
      setMetrics((previous) =>
        previous.descent === descent && previous.fit === fit ? previous : { descent, fit },
      )
    }
    measure()
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(() => measure())
    observer.observe(wrapper, { box: 'border-box' })
    return () => observer.disconnect()
  }, [wordmark])

  // Reveal choreography: letters rise through the floor line, reflection fades in, status lights up.
  React.useLayoutEffect(() => {
    const previous = wasRevealed.current
    wasRevealed.current = isRevealed
    if (previous === isRevealed) return
    for (const animation of animations.current) animation.cancel()
    animations.current = []
    for (const timer of timers.current) window.clearTimeout(timer)
    timers.current = []
    const nodes = letterRefs.current.slice(0, letters.length)
    const mirror = reflectionRef.current
    const motion = !reduced && nodes.every((node) => canAnimate(node))
    if (isRevealed) {
      if (!motion) {
        setLit(true)
        timers.current.push(window.setTimeout(() => onRevealEndRef.current?.(), 0))
        return
      }
      const risers = nodes.map((node, i) =>
        (node as HTMLElement).animate(
          [{ transform: 'translateY(110%)' }, { transform: 'translateY(0%)' }],
          {
            duration: WORDMARK_TIMING.letter,
            delay: WORDMARK_TIMING.lead + i * WORDMARK_TIMING.stagger,
            easing: EASE,
            fill: 'backwards',
          },
        ),
      )
      animations.current.push(...risers)
      if (canAnimate(mirror)) {
        const target = getComputedStyle(mirror).opacity
        animations.current.push(
          mirror.animate([{ opacity: 0 }, { opacity: target }], {
            duration: WORDMARK_TIMING.reflection,
            delay: lettersEnd + 100,
            easing: 'ease-out',
            fill: 'backwards',
          }),
        )
      }
      Promise.all(risers.map((animation) => animation.finished)).then(
        () => onRevealEndRef.current?.(),
        () => undefined,
      )
      timers.current.push(
        window.setTimeout(() => setLit(true), lettersEnd + WORDMARK_TIMING.statusAfter),
      )
      return
    }
    if (previous === null || !motion) return
    const last = nodes.length - 1
    nodes.forEach((node, i) => {
      animations.current.push(
        (node as HTMLElement).animate(
          [{ transform: 'translateY(0%)' }, { transform: 'translateY(110%)' }],
          {
            duration: WORDMARK_TIMING.drop,
            delay: (last - i) * 20,
            easing: EASE_IN,
            fill: 'backwards',
          },
        ),
      )
    })
    if (canAnimate(mirror)) {
      const from = mirror.getAnimations().length ? '0' : getComputedStyle(mirror).opacity
      animations.current.push(
        mirror.animate([{ opacity: from === '0' ? 0 : from }, { opacity: 0 }], {
          duration: 200,
          easing: 'ease-out',
          fill: 'backwards',
        }),
      )
    }
  }, [isRevealed, reduced, letters.length, lettersEnd])

  React.useLayoutEffect(() => {
    if (!lit) return
    const dot = dotRef.current
    const halo = haloRef.current
    const label = labelRef.current
    const clocks = officeRefs.current.filter((node): node is HTMLSpanElement => !!node)
    if (reduced || !canAnimate(dot)) return
    const local: Animation[] = []
    local.push(
      dot.animate([{ transform: 'scale(0)' }, { transform: 'scale(1)' }], {
        duration: 200,
        easing: EASE,
        fill: 'backwards',
      }),
    )
    if (canAnimate(label)) {
      local.push(
        label.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 320,
          delay: 120,
          easing: 'ease-out',
          fill: 'backwards',
        }),
      )
    }
    clocks.forEach((clock, i) => {
      if (!canAnimate(clock)) return
      local.push(
        clock.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(0%)' }], {
          duration: 380,
          delay: WORDMARK_TIMING.clocksAfter + i * 120,
          easing: EASE,
          fill: 'backwards',
        }),
      )
    })
    if (canAnimate(halo)) {
      local.push(
        halo.animate(
          [
            { transform: 'scale(1)', opacity: 0.55 },
            { transform: 'scale(2.1)', opacity: 0 },
          ],
          {
            duration: 2400,
            delay: 400,
            iterations: Number.POSITIVE_INFINITY,
            easing: 'ease-out',
          },
        ),
      )
    }
    return () => {
      for (const animation of local) animation.cancel()
    }
  }, [lit, reduced])

  const officeKey = (offices ?? []).map((office) => office.timeZone).join('|')
  React.useEffect(() => {
    if (!officeKey) return
    let timer = 0
    const tick = () => {
      setNow(Date.now())
      timer = window.setTimeout(tick, 60_000 - (Date.now() % 60_000) + 20)
    }
    tick()
    return () => window.clearTimeout(timer)
  }, [officeKey])

  React.useEffect(
    () => () => {
      for (const animation of animations.current) animation.cancel()
      for (const timer of timers.current) window.clearTimeout(timer)
    },
    [],
  )

  const glint = (index: number) => {
    setHover(index)
    const glyph = letterRefs.current[index]?.firstElementChild ?? null
    if (reduced || !canAnimate(glyph) || glyph.getAnimations().length) return
    glyph.animate(
      [{ backgroundPosition: '0% 0%' }, { backgroundPosition: '100% 0%' }],
      { duration: 640, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
    )
  }

  const subscribe = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!newsletter || mailStatus === 'sending' || mailStatus === 'done') return
    const input = emailRef.current
    const email = input?.value.trim() ?? ''
    if (!input || !input.checkValidity() || !email) {
      setMailStatus('invalid')
      return
    }
    setMailStatus('sending')
    try {
      await newsletter.onSubscribe(email)
      setMailStatus('done')
    } catch {
      setMailStatus('idle')
    }
  }

  const tone = status?.tone ?? 'ok'
  const descent = metrics.descent
  const fontSize = metrics.fit ? `${metrics.fit}px` : BASE_FONT
  const date = now ? new Date(now) : null

  return (
    <footer
      {...rest}
      ref={(node) => {
        rootRef.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) ref.current = node
      }}
      data-slot="wordmark-reveal-footer"
      data-revealed={isRevealed ? 'true' : 'false'}
      data-lit={lit ? 'true' : 'false'}
      data-reveal={reveal}
      className={`@container relative flex w-full flex-col border-t border-white/[0.08] bg-[#010409] text-prevu-text overflow-hidden ${className}`}
    >
      <div className="mx-auto flex w-full max-w-6xl 2xl:max-w-[1720px] flex-1 flex-col px-4 sm:px-6 pt-10 sm:pt-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,4.5fr)_minmax(0,7.5fr)] lg:gap-12">
          {brand && (
            <div data-brand className="max-w-[360px] space-y-3">
              <div className="flex items-center gap-2.5">
                {brand.mark && (
                  <span
                    aria-hidden="true"
                    className="inline-flex size-8 items-center justify-center shrink-0"
                  >
                    {brand.mark}
                  </span>
                )}
                <span className="text-lg font-black tracking-[0.04em] leading-none text-white">
                  {brand.name}
                </span>
              </div>
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#8b949e]">
                {brand.blurb}
              </p>
              {brand.email && (
                <a
                  href={`mailto:${brand.email}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 hover:text-emerald-400 transition-colors"
                >
                  <span>{brand.email}</span>
                </a>
              )}
              {newsletter && (
                <form
                  data-newsletter
                  data-status={mailStatus}
                  noValidate
                  onSubmit={subscribe}
                  className="pt-1 flex items-stretch gap-2"
                >
                  <div className="min-w-0 flex-1">
                    <label htmlFor={`${baseId}-email`} className="sr-only">
                      {newsletter.label ?? 'Email address'}
                    </label>
                    <input
                      ref={emailRef}
                      id={`${baseId}-email`}
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder={newsletter.placeholder ?? 'you@university.edu'}
                      aria-invalid={mailStatus === 'invalid' ? 'true' : undefined}
                      aria-describedby={mailStatus === 'invalid' ? `${baseId}-email-error` : undefined}
                      disabled={mailStatus === 'done' || mailStatus === 'sending'}
                      onChange={() => {
                        if (mailStatus === 'invalid') setMailStatus('idle')
                      }}
                      className={`h-9 w-full min-w-0 rounded-lg border bg-black/50 px-3 text-sm text-white outline-none transition-colors motion-reduce:transition-none placeholder:text-zinc-500 focus-visible:ring-2 focus-visible:ring-emerald-500/60 disabled:opacity-70 ${
                        mailStatus === 'invalid' ? 'border-red-500' : 'border-white/[0.12]'
                      }`}
                    />
                    {mailStatus === 'invalid' && (
                      <p id={`${baseId}-email-error`} className="mt-1 text-xs text-red-400">
                        Enter a valid email address.
                      </p>
                    )}
                  </div>
                  <button
                    type="submit"
                    data-subscribe
                    aria-label={
                      mailStatus === 'done' ? newsletter.doneLabel ?? 'Subscribed' : undefined
                    }
                    className={`inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg px-3.5 text-sm font-medium outline-none transition-colors duration-300 motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 ${
                      mailStatus === 'done'
                        ? 'bg-white/10 text-white'
                        : 'bg-[#238636] text-white hover:bg-[#2ea043]'
                    }`}
                  >
                    {mailStatus === 'sending' && (
                      <LoaderCircle
                        className="size-4 animate-spin motion-reduce:animate-none"
                        aria-hidden="true"
                      />
                    )}
                    {mailStatus === 'done' ? (
                      <Check className="size-4 text-emerald-400" aria-hidden="true" />
                    ) : null}
                    {mailStatus === 'done'
                      ? newsletter.doneLabel ?? 'Subscribed'
                      : newsletter.buttonLabel ?? 'Subscribe'}
                  </button>
                  <p className="sr-only" aria-live="polite">
                    {mailStatus === 'done' ? newsletter.doneLabel ?? 'Subscribed' : ''}
                  </p>
                </form>
              )}
            </div>
          )}

          <div
            className={`grid gap-8 ${
              columns.length >= 3
                ? 'grid-cols-2 sm:grid-cols-3'
                : columns.length === 2
                  ? 'grid-cols-2'
                  : 'grid-cols-1'
            }`}
          >
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title} data-column>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-white/85">
                  {column.title}
                </p>
                <ul className="mt-3.5 space-y-2.5">
                  {column.links.map((link) => {
                    const isExternal = link.external || /^https?:\/\//.test(link.href) || link.href.startsWith('mailto:')
                    const linkClasses =
                      'inline-block rounded-sm font-mono text-xs text-[#8b949e] outline-none transition-colors motion-reduce:transition-none hover:text-emerald-400 focus-visible:ring-2 focus-visible:ring-emerald-500/50'
                    return (
                      <li key={link.label}>
                        {isExternal ? (
                          <a
                            href={link.href}
                            target={link.href.startsWith('http') ? '_blank' : undefined}
                            rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className={linkClasses}
                          >
                            {link.label}
                          </a>
                        ) : (
                          <Link href={link.href} className={linkClasses}>
                            {link.label}
                          </Link>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {(status || (offices && offices.length > 0)) && (
          <div
            data-band
            className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/[0.08] py-3.5 text-xs"
          >
            {status && (
              <p
                role="status"
                data-status-indicator
                data-tone={tone}
                className="flex items-center gap-2.5 font-mono text-zinc-300"
              >
                <span className="relative inline-flex size-2.5 items-center justify-center">
                  <span
                    ref={haloRef}
                    aria-hidden="true"
                    data-halo
                    className={`absolute inset-0 rounded-full ${TONE[tone]} ${
                      lit && !reduced ? '' : 'opacity-0'
                    }`}
                  />
                  <span
                    ref={dotRef}
                    data-dot
                    className={`relative size-2.5 rounded-full ${TONE[tone]}`}
                    style={{ transform: lit ? 'scale(1)' : 'scale(0)' }}
                  />
                </span>
                <span ref={labelRef} style={{ opacity: lit ? 1 : 0 }}>
                  {lit ? status.label : ''}
                </span>
              </p>
            )}
            {offices && offices.length > 0 && (
              <ul
                data-offices
                aria-label="Local time"
                className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono tabular-nums text-zinc-500"
              >
                {offices.map((office, i) => (
                  <li
                    key={office.timeZone + office.city}
                    data-office={office.timeZone}
                    className="overflow-hidden leading-5"
                  >
                    <span
                      ref={(node) => {
                        officeRefs.current[i] = node
                      }}
                      className="inline-flex items-baseline gap-1.5 will-change-transform"
                      style={{ transform: lit ? 'translateY(0%)' : 'translateY(100%)' }}
                    >
                      <span>{office.city}</span>
                      <span data-office-time className="font-semibold text-zinc-200">
                        {date ? formatOfficeTime(date, office.timeZone) : '--:--'}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Giant Animated Wordmark + Floor Reflection */}
        <div
          ref={wordmarkRef}
          data-wordmark
          role="img"
          aria-label={wordmark}
          onPointerLeave={() => setHover(-1)}
          className="relative mt-auto select-none pt-6 sm:pt-10 font-black leading-none tracking-[-0.04em] [--glint:#34d399] [--wm:rgba(255,255,255,0.92)]"
          style={{ fontSize }}
        >
          <div
            ref={rowRef}
            data-row
            className="relative whitespace-nowrap text-center"
            style={{ clipPath: `inset(-100% 0 ${descent}px 0)`, marginBottom: `${-descent}px` }}
          >
            {letters.map((letter, i) => (
              <span
                key={`${i}-${letter}`}
                ref={(node) => {
                  letterRefs.current[i] = node
                }}
                data-letter={i}
                aria-hidden="true"
                onPointerEnter={() => glint(i)}
                className="inline-block will-change-transform"
                style={{ transform: isRevealed ? 'translateY(0%)' : 'translateY(110%)' }}
              >
                <span
                  data-glyph
                  className="inline-block transition-transform duration-150 ease-out will-change-transform motion-reduce:transition-none"
                  style={{
                    transform: hover === i ? 'translateY(-6px)' : 'translateY(0px)',
                    color: letter === '_' ? '#34d399' : 'var(--wm)',
                    backgroundImage:
                      letter === '_'
                        ? 'linear-gradient(105deg, #10b981 0%, #34d399 50%, #6ee7b7 100%)'
                        : 'linear-gradient(105deg, var(--wm) 0%, var(--wm) 44%, var(--glint) 50%, var(--wm) 56%, var(--wm) 100%)',
                    backgroundSize: '250% 100%',
                    backgroundPosition: '0% 0%',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  {letter === ' ' ? '\u00A0' : letter}
                </span>
              </span>
            ))}
            <span
              ref={probeRef}
              aria-hidden="true"
              data-baseline
              className="inline-block h-0 w-0 align-baseline"
            />
          </div>

          <div data-floor aria-hidden="true" className="relative h-px w-full bg-white/[0.12]" />

          {reflection && (
            <div
              ref={reflectionRef}
              data-reflection
              aria-hidden="true"
              className="relative overflow-hidden opacity-[0.14]"
              style={{
                height: '0.42em',
                maskImage: 'linear-gradient(to bottom, black 0%, transparent 92%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 0%, transparent 92%)',
                opacity: isRevealed ? undefined : 0,
              }}
            >
              <div
                data-mirror-row
                className="whitespace-nowrap text-center"
                style={{ transform: 'scaleY(-1)', marginTop: `${-descent - 1}px` }}
              >
                {letters.map((letter, i) => (
                  <span
                    key={`${i}-${letter}`}
                    data-mirror={i}
                    className="inline-block transition-transform duration-150 ease-out will-change-transform motion-reduce:transition-none"
                    style={{
                      transform: hover === i ? 'translateY(-6px)' : 'translateY(0px)',
                      color: letter === '_' ? '#34d399' : 'var(--wm)',
                      filter: 'blur(1px)',
                    }}
                  >
                    {letter === ' ' ? '\u00A0' : letter}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Legal & Socials Row */}
        <div
          data-legal
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-white/[0.06] py-5 text-[11px] font-mono text-[#7d8590]"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>© {new Date().getFullYear()} {brand?.name ?? 'Prevu'}. Student-run academic initiative for Chandigarh University.</span>
            {legal?.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="rounded-sm hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {legalNote && <span className="text-[#7d8590]/65">{legalNote}</span>}
            {socials && socials.length > 0 && (
              <ul aria-label="Social links" className="flex items-center gap-1">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target={social.href.startsWith('http') ? '_blank' : undefined}
                      rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      aria-label={social.label}
                      className="inline-flex size-8 items-center justify-center rounded-lg text-zinc-400 outline-none transition-colors motion-reduce:transition-none hover:bg-white/[0.06] hover:text-emerald-400 focus-visible:ring-2 focus-visible:ring-emerald-500/50 [&_svg]:size-4"
                    >
                      {social.icon}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default WordmarkRevealFooter
