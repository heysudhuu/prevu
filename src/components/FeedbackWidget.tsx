'use client';

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, FormEvent, KeyboardEvent, PointerEvent } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  Bug01Icon,
  Cancel01Icon,
  ChatFeedback01Icon,
  Idea01Icon,
  Link01Icon,
  Loading03Icon,
  Mail01Icon,
  Message01Icon,
  SentIcon,
  Tick02Icon
} from '@hugeicons/core-free-icons';

export type FeedbackKind = 'bug' | 'idea' | 'other';

export interface FeedbackPayload {
  kind: FeedbackKind;
  message: string;
  email?: string;
  url: string;
  title: string;
  viewport: string;
  userAgent: string;
  sentAt: string;
  company?: string;
}

export interface FeedbackWidgetProps {
  endpoint?: string;
  onSubmit?: (payload: FeedbackPayload) => Promise<void>;
  label?: string;
  title?: string;
  description?: string;
  side?: 'left' | 'right';
  theme?: 'dark' | 'light';
  accent?: string;
  width?: number;
  radius?: number;
  gap?: number;
  blur?: number;
  askEmail?: boolean;
  draggable?: boolean;
  intro?: boolean;
  defaultOpen?: boolean;
  closeOnOutsideClick?: boolean;
  contained?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

interface Box {
  width: number;
  height: number;
  limit: number;
  flap: number;
  top: number;
}

interface Drag {
  id: number;
  start: number;
  origin: number;
  moved: boolean;
  last: number;
  time: number;
  velocity: number;
}

const KINDS: { value: FeedbackKind; label: string; icon: typeof Bug01Icon; placeholder: string }[] = [
  { value: 'bug', label: 'Bug', icon: Bug01Icon, placeholder: 'What happened, and what did you expect?' },
  { value: 'idea', label: 'Idea', icon: Idea01Icon, placeholder: 'What would make this better?' },
  { value: 'other', label: 'Other', icon: Message01Icon, placeholder: 'Tell us anything.' }
];

const FLAP = 40;
const TIP = 16;
const FILLET = 18;
const BLEED = 56;
const MARGIN = 12;
const STIFFNESS = 290;
const DAMPING = 27;
const KAPPA = 0.5523;

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const rubber = (distance: number) => (distance * 26) / (distance + 26);

const band = (value: number, max: number) => {
  if (value < 0) return -rubber(-value);
  if (value > max) return max + rubber(value - max);
  return value;
};

const readable = (color: string) => {
  const hex = color.trim().replace('#', '');
  const full =
    hex.length === 3
      ? hex
          .split('')
          .map(char => char + char)
          .join('')
      : hex;
  if (!/^[0-9a-f]{6}$/i.test(full)) return '#ffffff';
  const [r, g, b] = [0, 2, 4].map(index => parseInt(full.slice(index, index + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.6 ? '#18181b' : '#ffffff';
};

const shapes = (box: Box, radius: number, flush: boolean, flip: boolean) => {
  const total = FLAP + box.width + (flush ? BLEED : 0);
  const top = Math.round((box.height - box.flap) / 2);
  const bottom = top + box.flap;
  const fillet = Math.max(0, Math.min(FILLET, top, box.height - bottom));
  const inner = Math.max(0, Math.min(radius, top - fillet));
  const outer = flush ? 0 : Math.min(radius, box.height / 2);
  const tip = Math.max(0, Math.min(TIP, box.flap / 2, FLAP - fillet));
  const point = (x: number, y: number) => `${(flip ? total - x : x).toFixed(2)} ${y.toFixed(2)}`;
  const turn = (ax: number, ay: number, cx: number, cy: number, bx: number, by: number) =>
    `L ${point(ax, ay)} C ${point(ax + (cx - ax) * KAPPA, ay + (cy - ay) * KAPPA)} ${point(bx + (cx - bx) * KAPPA, by + (cy - by) * KAPPA)} ${point(bx, by)}`;
  const tab = [
    turn(FLAP, bottom + fillet, FLAP, bottom, FLAP - fillet, bottom),
    turn(tip, bottom, 0, bottom, 0, bottom - tip),
    turn(0, top + tip, 0, top, tip, top),
    turn(FLAP - fillet, top, FLAP, top, FLAP, top - fillet)
  ].join(' ');
  return {
    total,
    edge: flip ? total - FLAP : FLAP,
    tip: flip ? total : 0,
    body: [
      `M ${point(FLAP + inner, 0)}`,
      turn(total - outer, 0, total, 0, total, outer),
      turn(total, box.height - outer, total, box.height, total - outer, box.height),
      turn(FLAP + inner, box.height, FLAP, box.height, FLAP, box.height - inner),
      tab,
      turn(FLAP, inner, FLAP, 0, FLAP + inner, 0),
      'Z'
    ].join(' '),
    tab: [`M ${point(FLAP + BLEED, bottom + fillet)}`, tab, `L ${point(FLAP + BLEED, top - fillet)}`, 'Z'].join(' ')
  };
};

const THEMES: Record<'dark' | 'light', Record<string, string>> = {
  dark: {
    '--fw-panel': 'rgba(22, 27, 34, 0.82)',
    '--fw-edge': 'rgba(255, 255, 255, 0.08)',
    '--fw-highlight': 'rgba(255, 255, 255, 0.07)',
    '--fw-shade': '1',
    '--fw-tile': 'linear-gradient(180deg, #30363d 0%, #21262d 100%)',
    '--fw-tile-edge': 'rgba(255, 255, 255, 0.07)',
    '--fw-tile-highlight': 'rgba(255, 255, 255, 0.12)',
    '--fw-tile-shadow': '0 4px 10px -4px rgba(0, 0, 0, 0.7)',
    '--fw-well': 'rgba(255, 255, 255, 0.07)',
    '--fw-hover-fill': 'rgba(255, 255, 255, 0.04)',
    '--fw-lift-ink': 'rgba(255, 255, 255, 0.08)',
    '--fw-ink': '#f0f6fc',
    '--fw-muted': 'rgba(240, 246, 252, 0.6)',
    '--fw-faint': 'rgba(240, 246, 252, 0.38)',
    '--fw-ring': 'rgba(46, 160, 67, 0.55)',
    '--fw-solid': '#f0f6fc',
    '--fw-solid-ink': '#0d1117',
    '--fw-hover': 'brightness(1.12)',
    '--fw-solid-hover': 'brightness(0.92)',
    '--fw-press': 'brightness(0.86)',
    '--fw-error': '#ff8f98'
  },
  light: {
    '--fw-panel': 'rgba(240, 240, 243, 0.8)',
    '--fw-edge': 'rgba(24, 24, 27, 0.07)',
    '--fw-highlight': 'rgba(255, 255, 255, 0.95)',
    '--fw-shade': '0.34',
    '--fw-tile': 'linear-gradient(180deg, #ffffff 0%, #f6f6f8 100%)',
    '--fw-tile-edge': 'rgba(24, 24, 27, 0.08)',
    '--fw-tile-highlight': 'rgba(255, 255, 255, 1)',
    '--fw-tile-shadow': '0 4px 10px -5px rgba(24, 24, 27, 0.25)',
    '--fw-well': 'rgba(24, 24, 27, 0.05)',
    '--fw-hover-fill': 'rgba(24, 24, 27, 0.035)',
    '--fw-lift-ink': 'rgba(24, 24, 27, 0.045)',
    '--fw-ink': '#27272a',
    '--fw-muted': 'rgba(39, 39, 42, 0.58)',
    '--fw-faint': 'rgba(39, 39, 42, 0.4)',
    '--fw-ring': 'rgba(24, 24, 27, 0.28)',
    '--fw-solid': '#27272a',
    '--fw-solid-ink': '#ffffff',
    '--fw-hover': 'brightness(0.97)',
    '--fw-solid-hover': 'brightness(1.3)',
    '--fw-press': 'brightness(0.92)',
    '--fw-error': '#cf2d44'
  }
};

const EASINGS = {
  '--fw-spring':
    'linear(0, 0.0603, 0.2033, 0.3821, 0.5633, 0.7258, 0.8584, 0.9574, 1.0242, 1.0634, 1.0809, 1.0828, 1.0747, 1.0613, 1.046, 1.0313, 1.0186, 1.0085, 1.0012, 0.9965, 0.994, 0.9931, 0.9933, 0.9941, 0.9953, 0.9966, 0.9978, 0.9988, 1)',
  '--fw-settle': 'cubic-bezier(0.22, 1, 0.36, 1)'
};

const STYLE =
  '@keyframes feedback-widget-spin { to { transform: rotate(360deg); } } @keyframes feedback-widget-draw { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }';

const SIDES = {
  right: { slider: 'right-0', layer: 'left-0', flap: 'left-0 flex-col-reverse', label: 'rotate-180', panel: 'left-10' },
  left: { slider: 'left-0', layer: 'right-0', flap: 'right-0 flex-col', label: '', panel: 'right-10' }
};

const LAYER = 'pointer-events-none absolute top-0';

const TILE =
  'bg-[image:var(--fw-tile)] [box-shadow:inset_0_0_0_1px_var(--fw-tile-edge),inset_0_1px_0_var(--fw-tile-highlight),var(--fw-tile-shadow)]';

const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--fw-ink)]';

const TITLE = 'm-0 text-base leading-[1.3] font-medium tracking-[-0.01em]';

const TEXT = 'm-0 text-[13px] leading-[1.45] text-pretty text-[color:var(--fw-muted)]';

const FIELD =
  'flex cursor-text rounded-[14px] bg-[var(--fw-well)] text-[color:var(--fw-faint)] [box-shadow:inset_0_0_0_1px_transparent] [transition:box-shadow_0.2s_ease,color_0.2s_ease] focus-within:text-[color:var(--fw-muted)] focus-within:[box-shadow:inset_0_0_0_1px_var(--fw-ring)]';

const CONTROL =
  'm-0 box-border min-w-0 flex-1 rounded-[inherit] border-none bg-transparent text-sm text-[color:var(--fw-ink)] outline-none placeholder:text-[color:var(--fw-faint)] placeholder:opacity-100 pointer-coarse:text-base';

const BUTTON = [
  'inline-flex h-[38px] flex-none cursor-pointer items-center gap-[7px] rounded-[12px] border-none py-0 text-[13.5px] leading-none font-medium [transition:filter_0.2s_ease,opacity_0.2s_ease]',
  'enabled:active:[filter:var(--fw-press)] disabled:cursor-not-allowed disabled:opacity-40',
  FOCUS
].join(' ');

const REDUCED = 'motion-reduce:[transition:none] motion-reduce:group-data-[status=sent]:[transition:none]';

const STOP = '[stop-color:var(--fw-lift-ink)]';

export default function FeedbackWidget({
  endpoint = '/api/feedback',
  onSubmit,
  label = 'Feedback',
  title = 'Send feedback',
  description = 'Tell us what works and what needs fixing.',
  side = 'right',
  theme = 'dark',
  accent,
  width = 360,
  radius = 24,
  gap = 12,
  blur = 20,
  askEmail = true,
  draggable = true,
  intro = true,
  defaultOpen = false,
  closeOnOutsideClick = true,
  contained = false,
  onOpenChange,
  className = ''
}: FeedbackWidgetProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [box, setBox] = useState<Box | null>(null);
  const [kind, setKind] = useState<FeedbackKind>('bug');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const rootRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLButtonElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLTextAreaElement>(null);
  const kindsRef = useRef<HTMLDivElement>(null);
  const gliderRef = useRef<HTMLSpanElement>(null);
  const motion = useRef({ x: 0, v: 0, target: 0, travel: 0, frame: 0, last: 0, placed: false });
  const drag = useRef<Drag | null>(null);
  const skipClick = useRef(false);
  const touch = useRef(false);
  const openRef = useRef(open);
  const notify = useRef(onOpenChange);
  notify.current = onOpenChange;

  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const direction = side === 'right' ? 1 : -1;
  const space = Math.max(0, gap);
  const flush = space === 0;
  const corner = Math.max(0, radius);

  const paint = useCallback(() => {
    const slider = sliderRef.current;
    if (!slider) return;
    const state = motion.current;
    slider.style.transform = `translate3d(${(direction * state.x).toFixed(2)}px, 0, 0)`;
    const reveal = state.travel > 0 ? Math.min(1, Math.max(0, 1 - state.x / state.travel)) : 0;
    slider.style.setProperty('--fw-reveal', reveal.toFixed(3));
    slider.style.setProperty('--fw-lift', Math.min(1, reveal * 6).toFixed(3));
  }, [direction]);

  const run = useCallback(() => {
    const state = motion.current;
    if (state.frame) return;
    state.last = performance.now();
    const step = (now: number) => {
      const elapsed = Math.min(0.04, Math.max(0, (now - state.last) / 1000));
      state.last = now;
      const count = Math.max(1, Math.ceil(elapsed / 0.004));
      const slice = elapsed / count;
      for (let index = 0; index < count; index++) {
        state.v += (-STIFFNESS * (state.x - state.target) - DAMPING * state.v) * slice;
        state.x += state.v * slice;
      }
      if (Math.abs(state.x - state.target) < 0.08 && Math.abs(state.v) < 2) {
        state.x = state.target;
        state.v = 0;
        state.frame = 0;
        paint();
        return;
      }
      paint();
      state.frame = requestAnimationFrame(step);
    };
    state.frame = requestAnimationFrame(step);
  }, [paint]);

  const change = useCallback((next: boolean) => {
    if (openRef.current === next) return;
    openRef.current = next;
    setOpen(next);
    notify.current?.(next);
    if (next && !touch.current) window.setTimeout(() => fieldRef.current?.focus({ preventScroll: true }), 240);
  }, []);

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    const panel = panelRef.current;
    const flap = flapRef.current;
    if (!root || !panel || !flap) return undefined;
    const measure = () => {
      const room = root.clientWidth - FLAP - space - MARGIN;
      const next: Box = {
        width: Math.round(Math.max(200, Math.min(width, room))),
        height: panel.offsetHeight,
        limit: Math.max(240, root.clientHeight - MARGIN * 2),
        flap: flap.offsetHeight,
        top: Math.max(MARGIN, Math.round((root.clientHeight - panel.offsetHeight) / 2))
      };
      setBox(previous =>
        previous &&
        previous.width === next.width &&
        previous.height === next.height &&
        previous.limit === next.limit &&
        previous.flap === next.flap &&
        previous.top === next.top
          ? previous
          : next
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    observer.observe(panel);
    observer.observe(flap);
    return () => observer.disconnect();
  }, [width, space]);

  useIsomorphicLayoutEffect(() => {
    if (!box) return undefined;
    const state = motion.current;
    const travel = box.width + space;
    const goal = open ? 0 : travel;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer = 0;
    if (!state.placed) {
      state.placed = true;
      state.travel = travel;
      state.target = goal;
      if (intro && !reduced) {
        state.x = travel + FLAP + 24;
        paint();
        timer = window.setTimeout(run, 260);
      } else {
        state.x = goal;
        paint();
      }
    } else if (state.travel !== travel) {
      state.x = state.travel > 0 ? (state.x / state.travel) * travel : goal;
      state.travel = travel;
      state.target = goal;
      paint();
      if (!drag.current?.moved) run();
    } else {
      state.target = goal;
      if (reduced) {
        state.x = goal;
        state.v = 0;
        paint();
      } else if (!drag.current?.moved) run();
    }
    return () => window.clearTimeout(timer);
  }, [box, open, space, intro, paint, run]);

  useEffect(
    () => () => {
      cancelAnimationFrame(motion.current.frame);
      motion.current.frame = 0;
    },
    []
  );

  useIsomorphicLayoutEffect(() => {
    const sent = status === 'sent';
    panelRef.current?.toggleAttribute('inert', !open);
    formRef.current?.toggleAttribute('inert', sent);
    doneRef.current?.toggleAttribute('inert', !sent);
  }, [open, status]);

  useIsomorphicLayoutEffect(() => {
    const track = kindsRef.current;
    const glider = gliderRef.current;
    if (!track || !glider) return;
    const active = track.querySelector<HTMLElement>('[aria-checked="true"]');
    if (!active) return;
    glider.style.width = `${active.offsetWidth}px`;
    glider.style.transform = `translate3d(${active.offsetLeft}px, 0, 0)`;
  }, [kind, box?.width]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      change(false);
      flapRef.current?.focus({ preventScroll: true });
    };
    const onDown = (event: globalThis.PointerEvent) => {
      if (!closeOnOutsideClick) return;
      const slider = sliderRef.current;
      if (slider && event.target instanceof Node && !slider.contains(event.target)) change(false);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open, closeOnOutsideClick, change]);

  useEffect(() => {
    if (open || status !== 'sent') return undefined;
    const timer = window.setTimeout(() => setStatus('idle'), 420);
    return () => window.clearTimeout(timer);
  }, [open, status]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (message.trim().length < 3 || status === 'sending') return;
    const payload: FeedbackPayload = {
      kind,
      message: message.trim(),
      email: email.trim() || undefined,
      url: window.location.href,
      title: document.title,
      viewport: `${window.innerWidth}×${window.innerHeight}`,
      userAgent: navigator.userAgent,
      sentAt: new Date().toISOString(),
      company
    };
    setStatus('sending');
    try {
      if (onSubmit) await onSubmit(payload);
      else {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!response.ok) throw new Error('failed');
      }
      setStatus('sent');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  const again = () => {
    setStatus('idle');
    window.setTimeout(() => fieldRef.current?.focus({ preventScroll: true }), 120);
  };

  const onKindKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const move =
      event.key === 'ArrowRight' || event.key === 'ArrowDown'
        ? 1
        : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
          ? -1
          : 0;
    if (!move) return;
    event.preventDefault();
    const index = KINDS.findIndex(item => item.value === kind);
    const next = KINDS[(index + move + KINDS.length) % KINDS.length];
    setKind(next.value);
    event.currentTarget.querySelector<HTMLElement>(`[data-kind="${next.value}"]`)?.focus();
  };

  const onFieldKey = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) formRef.current?.requestSubmit();
  };

  const onFlapDown = (event: PointerEvent<HTMLButtonElement>) => {
    touch.current = event.pointerType === 'touch';
    skipClick.current = false;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    drag.current = {
      id: event.pointerId,
      start: event.clientX,
      origin: motion.current.x,
      moved: false,
      last: event.clientX,
      time: event.timeStamp,
      velocity: 0
    };
    if (draggable) event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onFlapMove = (event: PointerEvent<HTMLButtonElement>) => {
    const active = drag.current;
    if (!active || active.id !== event.pointerId || !draggable) return;
    const offset = (event.clientX - active.start) * direction;
    if (!active.moved && Math.abs(offset) < 4) return;
    const state = motion.current;
    if (!active.moved) {
      active.moved = true;
      cancelAnimationFrame(state.frame);
      state.frame = 0;
      active.origin = state.x;
      active.start = event.clientX;
      active.last = event.clientX;
      active.time = event.timeStamp;
      return;
    }
    const elapsed = Math.max(1, event.timeStamp - active.time);
    active.velocity = 0.7 * ((((event.clientX - active.last) * direction) / elapsed) * 1000) + 0.3 * active.velocity;
    active.last = event.clientX;
    active.time = event.timeStamp;
    state.x = band(active.origin + offset, state.travel);
    state.v = 0;
    paint();
  };

  const onFlapUp = (event: PointerEvent<HTMLButtonElement>) => {
    const active = drag.current;
    drag.current = null;
    if (!active || active.id !== event.pointerId || !active.moved) return;
    skipClick.current = true;
    const state = motion.current;
    const idle = event.timeStamp - active.time > 90;
    const velocity = idle ? 0 : Math.max(-4200, Math.min(4200, active.velocity));
    const next = state.x + velocity * 0.18 < state.travel / 2;
    state.v = velocity;
    state.target = next ? 0 : state.travel;
    change(next);
    run();
  };

  const onFlapClick = () => {
    if (skipClick.current) {
      skipClick.current = false;
      return;
    }
    change(!openRef.current);
  };

  const active = KINDS.find(item => item.value === kind) ?? KINDS[0];
  const shape = box ? shapes(box, corner, flush, side === 'left') : null;
  const total = shape ? shape.total : 0;
  const path = shape ? shape.body : '';
  const ready = message.trim().length >= 3 && status !== 'sending';
  const cutout = box
    ? `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${total}' height='${box.height}'><path d='${path}'/></svg>`)}")`
    : undefined;

  const vars = {
    ...EASINGS,
    ...THEMES[theme],
    '--fw-blur': `${Math.max(0, blur)}px`,
    ...(accent ? { '--fw-solid': accent, '--fw-solid-ink': readable(accent), '--fw-ring': accent } : null)
  } as CSSProperties;

  return (
    <div
      ref={rootRef}
      className={`group pointer-events-none inset-0 z-1000 overflow-hidden font-[Geist,Inter,system-ui,sans-serif] text-[color:var(--fw-ink)] [-webkit-tap-highlight-color:transparent] ${contained ? 'absolute' : 'fixed'} ${className}`.trim()}
      style={vars}
      data-open={open ? '' : undefined}
      data-status={status}
    >
      <style>{STYLE}</style>
      <div
        ref={sliderRef}
        className={`absolute will-change-transform [--fw-lift:0] [--fw-reveal:0] ${SIDES[side].slider}`}
        style={
          box
            ? { top: box.top, width: FLAP + box.width + space, height: box.height }
            : { top: 0, width: FLAP + width + space, visibility: 'hidden' }
        }
      >
        {box ? (
          <>
            <svg
              className={`${LAYER} overflow-visible opacity-[var(--fw-shade)] ${SIDES[side].layer}`}
              width={total}
              height={box.height}
              aria-hidden="true"
            >
              <defs>
                <filter
                  id={`${id}-shade`}
                  filterUnits="userSpaceOnUse"
                  x={-110}
                  y={-90}
                  width={total + 220}
                  height={box.height + 240}
                  colorInterpolationFilters="sRGB"
                >
                  <feGaussianBlur in="SourceAlpha" stdDeviation="17" result="far" />
                  <feOffset in="far" dy="20" result="farMoved" />
                  <feComponentTransfer in="farMoved" result="farSoft">
                    <feFuncA type="linear" slope="0.46" />
                  </feComponentTransfer>
                  <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="near" />
                  <feOffset in="near" dy="5" result="nearMoved" />
                  <feComponentTransfer in="nearMoved" result="nearSoft">
                    <feFuncA type="linear" slope="0.32" />
                  </feComponentTransfer>
                  <feMerge>
                    <feMergeNode in="farSoft" />
                    <feMergeNode in="nearSoft" />
                  </feMerge>
                </filter>
                <mask
                  id={`${id}-cut`}
                  maskUnits="userSpaceOnUse"
                  x={-110}
                  y={-90}
                  width={total + 220}
                  height={box.height + 240}
                >
                  <rect x={-110} y={-90} width={total + 220} height={box.height + 240} fill="#fff" />
                  <path d={path} fill="#000" />
                </mask>
              </defs>
              <g mask={`url(#${id}-cut)`}>
                <path d={shape?.tab} className="opacity-[calc(1-var(--fw-lift))]" filter={`url(#${id}-shade)`} />
                <path d={path} className="opacity-[var(--fw-lift)]" filter={`url(#${id}-shade)`} />
              </g>
            </svg>
            <div
              className={`${LAYER} bg-[var(--fw-panel)] mask-size-[100%_100%] mask-no-repeat backdrop-blur-[var(--fw-blur)] backdrop-saturate-[1.6] ${SIDES[side].layer}`}
              style={{ width: total, height: box.height, WebkitMaskImage: cutout, maskImage: cutout }}
            />
          </>
        ) : null}

        <button
          ref={flapRef}
          type="button"
          className={`peer pointer-events-auto absolute z-2 box-border flex w-10 cursor-pointer touch-pan-y items-center gap-2.5 border-none bg-transparent px-0 py-4 text-[13px] leading-none font-medium text-[color:var(--fw-ink)] select-none focus-visible:rounded-[14px] focus-visible:outline-2 focus-visible:-outline-offset-6 focus-visible:outline-[color:var(--fw-ink)] ${SIDES[side].flap}`}
          style={box ? { top: Math.round((box.height - box.flap) / 2) } : undefined}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onFlapClick}
          onPointerDown={onFlapDown}
          onPointerMove={onFlapMove}
          onPointerUp={onFlapUp}
          onPointerCancel={onFlapUp}
        >
          <span className="grid size-[18px]" aria-hidden="true">
            <HugeiconsIcon
              icon={ChatFeedback01Icon}
              size={18}
              strokeWidth={1.6}
              className="col-start-1 row-start-1 scale-[calc(1-var(--fw-reveal)*0.4)] rotate-[calc(var(--fw-reveal)*-90deg)] opacity-[calc(1.75-var(--fw-reveal)*3)]"
            />
            <HugeiconsIcon
              icon={Cancel01Icon}
              size={18}
              strokeWidth={1.6}
              className="col-start-1 row-start-1 scale-[calc(0.6+var(--fw-reveal)*0.4)] rotate-[calc((1-var(--fw-reveal))*90deg)] opacity-[calc(var(--fw-reveal)*3-1.25)]"
            />
          </span>
          <span className={`whitespace-nowrap [writing-mode:vertical-rl] ${SIDES[side].label}`.trim()}>{label}</span>
        </button>

        <div
          ref={panelRef}
          id={`${id}-panel`}
          className={`pointer-events-auto absolute top-0 z-2 box-border flex flex-col overflow-hidden p-5 ${SIDES[side].panel}`}
          role="dialog"
          aria-label={title}
          style={{ width: box ? box.width : width, maxHeight: box ? box.limit : undefined }}
        >
          <form
            ref={formRef}
            className={`m-0 flex min-h-0 flex-initial flex-col gap-3 [transition:opacity_0.24s_ease,transform_0.5s_var(--fw-settle),visibility_0s] group-data-[status=sent]:invisible group-data-[status=sent]:[transform:scale(0.97)] group-data-[status=sent]:opacity-0 group-data-[status=sent]:[transition:opacity_0.2s_ease,transform_0.3s_ease,visibility_0s_0.2s] ${REDUCED}`}
            onSubmit={submit}
          >
            <div className="flex flex-none flex-col gap-1 pb-1">
              <p className={TITLE}>{title}</p>
              {description ? <p className={TEXT}>{description}</p> : null}
            </div>

            <div
              ref={kindsRef}
              className="relative grid flex-none grid-cols-3 gap-1 rounded-[14px] bg-[var(--fw-well)] p-1"
              role="radiogroup"
              aria-label="Type"
              onKeyDown={onKindKey}
            >
              <span
                ref={gliderRef}
                className={`pointer-events-none absolute top-1 left-0 h-[calc(100%-8px)] rounded-[10px] ${TILE} [transition:transform_0.5s_var(--fw-spring),width_0.5s_var(--fw-spring)] motion-reduce:[transition:none]`}
                aria-hidden="true"
              />
              {KINDS.map(item => (
                <button
                  key={item.value}
                  type="button"
                  role="radio"
                  data-kind={item.value}
                  aria-checked={kind === item.value}
                  tabIndex={kind === item.value ? 0 : -1}
                  className={`relative flex h-9 cursor-pointer items-center justify-center gap-[7px] rounded-[10px] border-none bg-transparent p-0 text-[13px] leading-none font-medium text-[color:var(--fw-muted)] [transition:color_0.2s_ease,background-color_0.2s_ease] aria-checked:text-[color:var(--fw-ink)] aria-[checked=false]:hover:bg-[var(--fw-hover-fill)] aria-[checked=false]:hover:text-[color:var(--fw-ink)] ${FOCUS}`}
                  onClick={() => setKind(item.value)}
                >
                  <HugeiconsIcon icon={item.icon} size={16} strokeWidth={1.6} />
                  {item.label}
                </button>
              ))}
            </div>

            <label className={`${FIELD} h-[108px] min-h-14 flex-initial`}>
              <textarea
                ref={fieldRef}
                className={`${CONTROL} h-full min-h-0 resize-none px-3.5 py-3 leading-normal [scrollbar-color:var(--fw-faint)_transparent] [scrollbar-width:thin]`}
                value={message}
                onChange={event => setMessage(event.target.value)}
                onKeyDown={onFieldKey}
                placeholder={active.placeholder}
                maxLength={2000}
                aria-label="Message"
              />
            </label>

            {askEmail ? (
              <label className={`${FIELD} h-11 min-h-11 flex-none items-center gap-2.5 px-3.5`}>
                <HugeiconsIcon icon={Mail01Icon} size={16} strokeWidth={1.6} className="flex-none" />
                <input
                  type="email"
                  className={`${CONTROL} h-full p-0 leading-[1.2]`}
                  value={email}
                  onChange={event => setEmail(event.target.value)}
                  placeholder="Email, if you'd like a reply"
                  autoComplete="email"
                  aria-label="Email"
                />
              </label>
            ) : null}

            <input
              className="pointer-events-none absolute size-px border-none p-0 opacity-0"
              tabIndex={-1}
              autoComplete="off"
              value={company}
              onChange={event => setCompany(event.target.value)}
              aria-hidden="true"
            />

            <div className="flex flex-none items-center justify-between gap-3 pt-1">
              <span
                className="flex min-w-0 items-center gap-1.5 text-[12.5px] leading-[1.3] text-[color:var(--fw-muted)] data-[error]:text-[color:var(--fw-error)]"
                data-error={status === 'error' ? '' : undefined}
                aria-live="polite"
              >
                {status === 'error' ? null : (
                  <HugeiconsIcon icon={Link01Icon} size={14} strokeWidth={1.6} className="flex-none" />
                )}
                {status === 'error' ? "That didn't send. Try again." : 'Page URL attached.'}
              </span>
              <button
                type="submit"
                className={`${BUTTON} bg-[var(--fw-solid)] pr-3 pl-3.5 text-[color:var(--fw-solid-ink)] [box-shadow:0_4px_12px_-6px_rgba(0,0,0,0.5)] enabled:hover:[filter:var(--fw-solid-hover)]`}
                disabled={!ready}
              >
                {status === 'sending' ? 'Sending' : 'Send'}
                <span
                  className="grid size-4 data-[busy]:[animation:feedback-widget-spin_0.9s_linear_infinite]"
                  data-busy={status === 'sending' ? '' : undefined}
                  aria-hidden="true"
                >
                  <HugeiconsIcon icon={status === 'sending' ? Loading03Icon : SentIcon} size={16} strokeWidth={1.7} />
                </span>
              </button>
            </div>
          </form>

          <div
            ref={doneRef}
            className={`invisible absolute inset-5 flex [transform:translateY(10px)] flex-col items-center justify-center gap-1.5 text-center opacity-0 [transition:opacity_0.2s_ease,transform_0.3s_ease,visibility_0s_0.2s] group-data-[status=sent]:visible group-data-[status=sent]:[transform:none] group-data-[status=sent]:opacity-100 group-data-[status=sent]:[transition:opacity_0.3s_ease_0.12s,transform_0.6s_var(--fw-spring)_0.12s,visibility_0s] ${REDUCED}`}
            aria-live="polite"
          >
            <span
              className={`mb-2.5 grid size-12 place-items-center rounded-[16px] text-[color:var(--fw-ink)] ${TILE}`}
              aria-hidden="true"
            >
              <HugeiconsIcon
                icon={Tick02Icon}
                size={22}
                strokeWidth={1.8}
                className="motion-safe:group-data-[status=sent]:[animation:feedback-widget-draw_0.5s_var(--fw-settle)_0.3s_both]"
              />
            </span>
            <p className={TITLE}>Thanks, it&apos;s on its way.</p>
            <p className={TEXT}>We read every message.</p>
            <button
              type="button"
              className={`${BUTTON} mt-3.5 px-3.5 text-[color:var(--fw-ink)] ${TILE} hover:[filter:var(--fw-hover)]`}
              onClick={again}
            >
              Send another
            </button>
          </div>
        </div>

        {box ? (
          <svg
            className={`group/rim ${LAYER} z-3 overflow-visible ${SIDES[side].layer}`}
            width={total}
            height={box.height}
            aria-hidden="true"
          >
            <defs>
              <clipPath id={`${id}-clip`}>
                <path d={path} />
              </clipPath>
              <linearGradient
                id={`${id}-lift`}
                gradientUnits="userSpaceOnUse"
                x1={shape?.tip}
                x2={shape?.edge}
                y1={0}
                y2={0}
              >
                <stop offset="0" className={STOP} />
                <stop offset="0.5" className={STOP} />
                <stop offset="1" className={STOP} stopOpacity="0" />
              </linearGradient>
              <mask id={`${id}-lit`} maskUnits="userSpaceOnUse" x={0} y={0} width={total} height={box.height}>
                <path d={path} fill="#fff" />
                <path d={path} fill="#000" transform="translate(0 1)" />
              </mask>
            </defs>
            <path
              d={shape?.tab}
              className="opacity-0 [transition:opacity_0.2s_ease] group-peer-hover/rim:opacity-100"
              fill={`url(#${id}-lift)`}
            />
            <path d={path} className="fill-none stroke-[color:var(--fw-edge)] stroke-2" clipPath={`url(#${id}-clip)`} />
            <path d={path} className="fill-[var(--fw-highlight)]" mask={`url(#${id}-lit)`} />
          </svg>
        ) : null}
      </div>
    </div>
  );
}
