import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router';
import { FileJourney, LeadLoop, UniversityInflow } from '../components/mock/Grow';
import { Workspace } from '../components/mock/Workspace';
import { Arrow, Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { Icon } from '../components/ui/Icon';
import { SpotlightPanel } from '../components/ui/Panels';
import { ProductHero } from '../components/ui/ProductHero';
import { Label, SectionHeader } from '../components/ui/Section';
import { GROW, type Chapter, type DemoRole, type Point } from '../content/grow';
import { contactLink, demoLink } from '../content/site';
import { usePageMeta } from '../lib/usePageMeta';

/** Three short points under a chapter's panel, divided by hairlines. */
function Points({ points }: { points: Point[] }) {
  return (
    <div className="mt-3 grid gap-px overflow-clip rounded-2xl border border-line bg-line md:grid-cols-3">
      {points.map((p) => (
        <div key={p.title} className="bg-canvas">
          <div className="reveal flex h-full items-start gap-3.5 p-6">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
              <Icon name={p.icon} size={16} />
            </span>
            <span>
              <span className="block text-[15px] font-medium tracking-[-0.01em]">{p.title}</span>
              <span className="mt-0.5 block text-sm leading-relaxed text-ink-2">{p.text}</span>
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Clipboard API blocked (no permission or no secure context): fall back to a hidden textarea.
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }
}

/** A whole-card link that opens the demo workspace signed in to one role. */
function DemoRoleCard({ role }: { role: DemoRole }) {
  const featured = role.featured === true;
  return (
    <a
      href={role.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group reveal relative flex flex-col rounded-2xl p-6 text-left ring-1 transition-[translate,box-shadow,background-color] duration-300 ease-out-expo hover:-translate-y-1 hover:shadow-lift md:p-7 ${
        featured ? 'border-beam bg-surface shadow-card ring-accent/15' : 'bg-surface/70 ring-line hover:bg-surface'
      }`}
    >
      <span className="flex items-start justify-between gap-3">
        <span
          className={`grid size-11 place-items-center rounded-xl ring-1 transition-colors ${
            featured ? 'bg-accent text-white ring-accent shadow-[0_8px_20px_-8px_rgb(67_97_238/0.7)]' : 'bg-subtle text-ink ring-line group-hover:text-accent'
          }`}
        >
          <Icon name={role.icon} size={19} />
        </span>
        <span
          className={`rounded-full px-2.5 py-1 text-[11.5px] leading-none font-medium ring-1 ring-inset ${
            featured ? 'bg-accent-soft text-accent ring-accent/20' : 'bg-surface text-ink-3 ring-line'
          }`}
        >
          {role.tag}
        </span>
      </span>

      <h3 className="mt-6 text-[19px] font-medium tracking-[-0.02em] text-ink">{role.title}</h3>
      <p className="mt-1.5 text-[14px] leading-relaxed text-ink-2 md:min-h-[2lh]">{role.text}</p>

      <ul className="mt-5 flex flex-col gap-2.5 text-[13.5px] text-ink-2">
        {role.points.map((p) => (
          <li key={p} className="flex gap-2.5">
            <Icon name="check" size={15} className="mt-0.5 text-accent" />
            {p}
          </li>
        ))}
      </ul>

      <span className="mt-auto pt-7">
        <span className="flex items-center justify-between border-t border-line pt-4 text-[14px] font-medium text-ink">
          Enter as {role.title}
          <span
            className={`grid size-8 place-items-center rounded-full transition-[background-color,color,translate] duration-300 group-hover:translate-x-0.5 ${
              featured ? 'bg-ink text-canvas' : 'bg-subtle text-ink-2 ring-1 ring-line group-hover:bg-ink group-hover:text-canvas group-hover:ring-ink'
            }`}
          >
            <Icon name="arrowUpRight" size={14} />
          </span>
        </span>
      </span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** Closing call to action: the organization signup link, to copy or open in a new tab. */
function SignupPanel({ signup }: { signup: typeof GROW.demo.signup }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    await copyText(signup.href);
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="reveal relative isolate mt-3 overflow-hidden rounded-2xl bg-surface p-6 shadow-card md:p-8">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(55%_140%_at_100%_0%,rgb(67_97_238/0.09),transparent_65%)]" />
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <div className="flex items-start gap-4 text-left">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
            <Icon name="building" size={19} />
          </span>
          <div>
            <h3 className="text-[17px] font-medium tracking-[-0.015em] text-ink">{signup.title}</h3>
            <p className="mt-1 max-w-md text-[14px] leading-relaxed text-ink-2">{signup.text}</p>
          </div>
        </div>

        <div className="flex w-full flex-col gap-2.5 sm:flex-row sm:items-center lg:w-auto">
          <button
            type="button"
            onClick={copy}
            title={signup.href}
            aria-label="Copy signup link"
            className="group/copy flex h-10 min-w-0 flex-1 items-center gap-2.5 rounded-full bg-canvas pr-1.5 pl-4 text-left ring-1 ring-line ring-inset transition-shadow hover:ring-line-2 lg:w-[360px] lg:flex-none"
          >
            <Icon name="lock" size={13} className="text-ink-3" />
            <span className="min-w-0 flex-1 truncate font-mono text-[12px] text-ink-2">{signup.href.replace(/^https?:\/\//, '')}</span>
            <span
              className={`inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-[12px] font-medium ring-1 ring-inset transition-colors ${
                copied ? 'bg-success-soft text-success ring-success/25' : 'bg-surface text-ink ring-line group-hover/copy:ring-line-2'
              }`}
            >
              <Icon name={copied ? 'check' : 'copy'} size={13} />
              {copied ? 'Copied' : 'Copy link'}
            </span>
          </button>
          <Button href={signup.href} external className="shrink-0">
            {signup.cta}
            <Icon name="arrowUpRight" size={14} className="transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            <span className="sr-only"> (opens in a new tab)</span>
          </Button>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {copied ? 'Signup link copied to clipboard' : ''}
      </p>
    </div>
  );
}

/** A numbered chapter: header, a large illustration, then three points, with an optional closing action. */
function ChapterSection({ chapter, cta, children }: { chapter: Chapter; cta?: ReactNode; children: ReactNode }) {
  return (
    <section id={chapter.id} className="scroll-mt-16 py-20 md:py-28">
      <Container>
        <SectionHeader
          label={
            <Label>
              {chapter.num} {chapter.label}
            </Label>
          }
          title={chapter.title}
          text={chapter.text}
          link={chapter.link}
        />
        <div className="mt-12 md:mt-16">
          <SpotlightPanel title={chapter.panel.title} text={chapter.panel.text}>
            {children}
          </SpotlightPanel>
          <Points points={chapter.points} />
          {cta && <div className="reveal mt-8 flex justify-start">{cta}</div>}
        </div>
      </Container>
    </section>
  );
}

export function GrowWithUs() {
  usePageMeta();
  const { hash } = useLocation();
  const { hero, agenda, send, universities, toolkit, demo } = GROW;

  // Open shared links such as /grow-with-us#demo at their section. Deferred so it runs after the
  // layout's scroll-to-top on navigation.
  useEffect(() => {
    if (!hash) return;
    const t = window.setTimeout(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView(), 0);
    return () => window.clearTimeout(t);
  }, [hash]);

  return (
    <>
      <ProductHero label={hero.label} title={hero.title} lead={hero.lead} backdrop="network">
        <Button {...demoLink()}>
          Try Demo <Arrow />
        </Button>
        <Button to={contactLink('join')} variant="secondary">
          Join the network
        </Button>
      </ProductHero>

      <nav aria-label="On this page" className="pt-10 md:pt-14">
        <Container>
          <ol className="grid gap-px overflow-clip rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {agenda.map((a) => (
              <li key={a.id} className="bg-canvas">
                <a href={`#${a.id}`} className="group flex h-full items-center justify-between gap-4 p-5 transition-colors hover:bg-subtle md:p-6">
                  <span>
                    <span className="block font-mono text-[12px] text-ink-3">{a.num}</span>
                    <span className="mt-1.5 block text-[15px] font-medium tracking-[-0.01em] text-ink">{a.title}</span>
                    <span className="block text-[13px] text-ink-3">{a.text}</span>
                  </span>
                  <Icon name="arrow" size={15} className="shrink-0 rotate-90 text-ink-3 transition-transform group-hover:translate-y-0.5 group-hover:text-ink" />
                </a>
              </li>
            ))}
          </ol>
        </Container>
      </nav>

      <ChapterSection
        chapter={send}
        cta={
          <Button to="/universities" variant="secondary">
            Show all universities <Arrow />
          </Button>
        }
      >
        <FileJourney />
      </ChapterSection>

      <ChapterSection chapter={universities}>
        <UniversityInflow />
      </ChapterSection>

      <section id={toolkit.id} className="scroll-mt-16 py-20 md:py-28">
        <Container>
          <SectionHeader
            label={
              <Label>
                {toolkit.num} {toolkit.label}
              </Label>
            }
            title={toolkit.title}
            text={toolkit.text}
            link={toolkit.link}
          />
          <div className="mt-12 md:mt-16">
            <LeadLoop />
          </div>
          <p className="reveal mx-auto mt-6 flex max-w-xl items-start justify-center gap-2 text-center text-[13.5px] text-ink-3">
            <Icon name="repeat" size={15} className="mt-0.5 shrink-0 text-accent" />
            {toolkit.loop}
          </p>
          <div className="mt-14">
            <p className="reveal font-mono text-[12px] text-ink-3">Also in the toolkit</p>
            <div className="mt-4 grid gap-px overflow-clip rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {toolkit.tools.map((t) => (
                <Link key={t.title} to="/toolkit" className="group bg-canvas transition-colors hover:bg-subtle">
                  <span className="reveal flex items-center gap-3.5 p-5">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-surface text-ink-2 ring-1 ring-line transition-colors group-hover:text-accent">
                      <Icon name={t.icon} size={16} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[14.5px] font-medium tracking-[-0.01em] text-ink">{t.title}</span>
                      <span className="block text-[13px] text-ink-3">{t.text}</span>
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section id={demo.id} aria-labelledby="demo-title" className="relative isolate scroll-mt-16 overflow-clip border-t border-line pt-24 md:pt-32">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(50%_45%_at_50%_30%,rgb(110_139_255/0.18),transparent_70%)]" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--color-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-line)_1px,transparent_1px)] [mask-image:radial-gradient(60%_45%_at_50%_25%,black,transparent)] bg-[size:56px_56px] opacity-60"
        />
        <Container>
          <div className="flex flex-col items-center gap-6 text-center">
            <Label>
              {demo.num} {demo.label}
            </Label>
            <h2 id="demo-title" className="reveal text-[2.5rem] leading-[1.06] font-medium tracking-[-0.035em] sm:text-[3.4rem] md:text-[4rem]">
              {demo.title[0]}
              <br />
              {demo.title[1]}
            </h2>
            <p className="reveal max-w-lg text-[17px] leading-relaxed text-ink-2">{demo.text}</p>
            <ul className="reveal flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-ink-3">
              {demo.perks.map((p) => (
                <li key={p.text} className="flex items-center gap-1.5">
                  <Icon name={p.icon} size={14} className="text-accent" />
                  {p.text}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-14 grid gap-3 md:mt-16 md:grid-cols-3">
            {demo.roles.map((r) => (
              <DemoRoleCard key={r.title} role={r} />
            ))}
          </div>

          <SignupPanel signup={demo.signup} />
        </Container>
        <Container className="mt-16 md:mt-20">
          <div className="reveal [mask-image:linear-gradient(to_bottom,black_62%,transparent)]">
            <Workspace />
          </div>
        </Container>
      </section>
    </>
  );
}
