import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { PortfolioBundle, PortfolioSection } from "@/types/domain";

export function HeroCentered({
  portfolio,
}: Readonly<{ portfolio: PortfolioBundle; section: PortfolioSection }>) {
  return (
    <section className="bg-[var(--lotus-hero)] px-6 py-20 sm:px-10 lg:px-16">
      <div className="mx-auto grid max-w-6xl gap-10 text-center lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:text-left">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[var(--lotus-accent)]">
            {portfolio.profile.profession}
          </p>
          <h1 className="mt-6 font-display text-5xl font-semibold tracking-tight text-[var(--lotus-ink)] sm:text-6xl">
            {portfolio.profile.fullName}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[var(--lotus-muted)] lg:mx-0">
            {portfolio.profile.bio}
          </p>
          <PrimaryLinks portfolio={portfolio} centered />
        </div>
        <div className="relative mx-auto aspect-[4/4.6] w-full max-w-sm overflow-hidden rounded-[2rem] border border-white/40 shadow-[0_20px_50px_rgba(15,23,42,0.16)]">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${portfolio.profile.photoUrl})` }}
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.02) 0%, rgba(15,23,42,0.34) 100%)" }}
          />
        </div>
      </div>
    </section>
  );
}

export function HeroSplit({
  portfolio,
}: Readonly<{ portfolio: PortfolioBundle; section: PortfolioSection }>) {
  return (
    <section className="bg-[var(--lotus-panel)] px-6 py-20 text-[var(--lotus-panel-ink)] sm:px-10 lg:px-16">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--lotus-accent)]">
            {portfolio.profile.profession}
          </p>
          <h1 className="mt-5 font-display text-5xl font-semibold tracking-tight sm:text-6xl">
            {portfolio.profile.fullName}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[color:color-mix(in_srgb,var(--lotus-panel-ink)_70%,transparent)]">
            {portfolio.profile.bio}
          </p>
          <PrimaryLinks portfolio={portfolio} dark />
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-white/8 p-8 backdrop-blur">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${portfolio.profile.photoUrl})` }}
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(180deg, transparent 20%, rgba(2,6,23,0.58) 100%)" }}
            />
            <div className="absolute inset-x-5 bottom-5 rounded-[1.25rem] bg-white/10 p-4 backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--lotus-accent)]">
                Preview Profile
              </p>
              <p className="mt-2 text-xl font-semibold text-white">{portfolio.profile.fullName}</p>
              <p className="mt-1 text-sm text-white/75">{portfolio.profile.profession}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HeroMinimal({
  portfolio,
}: Readonly<{ portfolio: PortfolioBundle; section: PortfolioSection }>) {
  return (
    <section className="border-b border-[var(--lotus-border)] bg-[var(--lotus-surface)] px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--lotus-muted)]">
            {portfolio.profile.profession}
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold text-[var(--lotus-ink)] sm:text-5xl">
            {portfolio.profile.fullName}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[var(--lotus-muted)]">
            {portfolio.profile.bio}
          </p>
        </div>
        <div className="relative aspect-[4/4.4] overflow-hidden rounded-[1.8rem] border border-[var(--lotus-border)] bg-[var(--lotus-surface-alt)]">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${portfolio.profile.photoUrl})` }}
          />
        </div>
      </div>
    </section>
  );
}

export function HeroSpotlight({
  portfolio,
}: Readonly<{ portfolio: PortfolioBundle; section: PortfolioSection }>) {
  return (
    <section className="px-6 py-20 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl rounded-[2.5rem] border border-[var(--lotus-border)] bg-[var(--lotus-surface)] p-8 shadow-sm lg:p-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[var(--lotus-accent)]">
              Featured Portfolio
            </p>
            <h1 className="mt-5 font-display text-5xl font-semibold tracking-tight text-[var(--lotus-ink)] sm:text-6xl">
              {portfolio.profile.fullName}
            </h1>
            <p className="mt-3 text-xl text-[var(--lotus-accent-strong)]">
              {portfolio.profile.profession}
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--lotus-muted)]">
              {portfolio.profile.bio}
            </p>
            <PrimaryLinks portfolio={portfolio} />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-[var(--lotus-border)]">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${portfolio.profile.photoUrl})` }}
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(180deg, transparent 30%, rgba(15,23,42,0.45) 100%)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function HeroFrame({
  portfolio,
}: Readonly<{ portfolio: PortfolioBundle; section: PortfolioSection }>) {
  return (
    <section className="px-6 py-20 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl border border-[var(--lotus-border)] bg-[var(--lotus-surface)] p-3">
        <div className="grid gap-0 border border-[var(--lotus-border)] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="px-6 py-14 sm:px-10 lg:px-14">
            <p className="text-sm uppercase tracking-[0.3em] text-[var(--lotus-accent)]">
              One Page Portfolio
            </p>
            <h1 className="mt-5 font-display text-5xl font-semibold text-[var(--lotus-ink)] sm:text-6xl">
              {portfolio.profile.fullName}
            </h1>
            <p className="mt-4 text-xl text-[var(--lotus-accent-strong)]">
              {portfolio.profile.profession}
            </p>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--lotus-muted)]">
              {portfolio.profile.bio}
            </p>
          </div>
          <div className="relative min-h-[340px] overflow-hidden border-t border-[var(--lotus-border)] lg:border-l lg:border-t-0">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${portfolio.profile.photoUrl})` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function HeroImmersive({
  portfolio,
}: Readonly<{ portfolio: PortfolioBundle; section: PortfolioSection }>) {
  return (
    <section className="px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
      <div className="relative mx-auto min-h-[540px] max-w-7xl overflow-hidden rounded-[2.5rem] bg-[var(--lotus-panel)] text-[var(--lotus-panel-ink)]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-55"
          style={{ backgroundImage: `url(${portfolio.profile.photoUrl})` }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,6,23,0.88)_0%,rgba(2,6,23,0.54)_45%,rgba(2,6,23,0.18)_100%)]" />
        <div className="relative grid min-h-[540px] items-end px-6 py-10 sm:px-10 lg:px-14 lg:py-14">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[var(--lotus-accent)]">
              Signature Portfolio
            </p>
            <h1 className="mt-5 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              {portfolio.profile.fullName}
            </h1>
            <p className="mt-4 text-xl text-white/80">{portfolio.profile.profession}</p>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/72">
              {portfolio.profile.bio}
            </p>
            <PrimaryLinks portfolio={portfolio} dark />
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutCard({ portfolio }: Readonly<{ portfolio: PortfolioBundle }>) {
  return (
    <section className="px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto grid max-w-6xl gap-6 rounded-[2rem] border border-[var(--lotus-border)] bg-[var(--lotus-surface-alt)] p-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative min-h-[280px] overflow-hidden rounded-[1.5rem]">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${portfolio.profile.photoUrl})` }}
          />
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--lotus-accent)]">
            Tentang Saya
          </p>
          <p className="mt-6 text-lg leading-8 text-[var(--lotus-muted)]">{portfolio.profile.bio}</p>
        </div>
      </div>
    </section>
  );
}

export function AboutPlain({ portfolio }: Readonly<{ portfolio: PortfolioBundle }>) {
  return (
    <section className="px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <h2 className="font-display text-3xl font-semibold text-[var(--lotus-ink)]">Tentang</h2>
          <p className="mt-5 text-base leading-8 text-[var(--lotus-muted)]">{portfolio.profile.bio}</p>
        </div>
        <div className="relative min-h-[260px] overflow-hidden rounded-[1.75rem] border border-[var(--lotus-border)]">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${portfolio.profile.photoUrl})` }}
          />
        </div>
      </div>
    </section>
  );
}

export function AboutSplit({ portfolio }: Readonly<{ portfolio: PortfolioBundle }>) {
  return (
    <section className="px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-[2rem] bg-[var(--lotus-accent-soft)] p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--lotus-accent-strong)]">
            About
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-[var(--lotus-ink)]">
            Profesional dengan fokus pada hasil.
          </h2>
        </div>
        <div className="rounded-[2rem] border border-[var(--lotus-border)] bg-[var(--lotus-surface)] p-8">
          <p className="text-base leading-8 text-[var(--lotus-muted)]">{portfolio.profile.bio}</p>
        </div>
      </div>
    </section>
  );
}

export function ProjectsGrid({ portfolio }: Readonly<{ portfolio: PortfolioBundle }>) {
  return (
    <section className="px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <SectionTitle title="Project" subtitle="Kumpulan karya dan studi kasus pilihan." />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {portfolio.projects.map((project) => (
            <article
              key={project.id}
              className="rounded-[1.75rem] border border-[var(--lotus-border)] bg-[var(--lotus-surface)] p-6 shadow-sm"
            >
              <div className="relative h-44 overflow-hidden rounded-[1.25rem]">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${project.imageUrl})` }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(180deg, transparent 20%, rgba(15,23,42,0.22) 100%)" }}
                />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-[var(--lotus-ink)]">{project.name}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--lotus-muted)]">{project.description}</p>
              <TechTags items={project.techStack} projectId={project.id} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectsList({ portfolio }: Readonly<{ portfolio: PortfolioBundle }>) {
  return (
    <section className="px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-5xl">
        <SectionTitle title="Project Pilihan" subtitle="Daftar project dalam format yang lebih ringkas." />
        <div className="mt-8 space-y-4">
          {portfolio.projects.map((project) => (
            <article
              key={project.id}
              className="rounded-[1.5rem] border border-[var(--lotus-border)] bg-[var(--lotus-surface)] p-6"
            >
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div className="relative h-36 w-full overflow-hidden rounded-[1.25rem] md:max-w-[240px]">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${project.imageUrl})` }}
                  />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[var(--lotus-ink)]">{project.name}</h3>
                  <p className="mt-2 text-sm leading-7 text-[var(--lotus-muted)]">{project.description}</p>
                </div>
                <Link
                  href={project.link || "#"}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--lotus-accent)]"
                >
                  Buka project
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectsCards({ portfolio }: Readonly<{ portfolio: PortfolioBundle }>) {
  return (
    <section className="px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <SectionTitle title="Selected Work" subtitle="Tampilan card besar untuk sorotan karya." />
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {portfolio.projects.map((project) => (
            <article
              key={project.id}
              className="rounded-[1.75rem] border border-[var(--lotus-border)] bg-[var(--lotus-surface)] p-5"
            >
              <div className="relative h-36 overflow-hidden rounded-[1.25rem]">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${project.imageUrl})` }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(180deg, transparent 15%, rgba(15,23,42,0.28) 100%)" }}
                />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[var(--lotus-ink)]">{project.name}</h3>
              <p className="mt-2 text-sm leading-7 text-[var(--lotus-muted)]">{project.description}</p>
              <TechTags items={project.techStack.slice(0, 3)} projectId={project.id} compact />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectsEditorial({ portfolio }: Readonly<{ portfolio: PortfolioBundle }>) {
  return (
    <section className="px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <SectionTitle title="Case Studies" subtitle="Susunan editorial untuk menonjolkan proyek utama lebih kuat." />
        <div className="mt-8 space-y-8">
          {portfolio.projects.map((project, index) => (
            <article
              key={project.id}
              className="grid gap-6 rounded-[2rem] border border-[var(--lotus-border)] bg-[var(--lotus-surface)] p-6 lg:grid-cols-[1.05fr_0.95fr]"
            >
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--lotus-accent)]">
                  Proyek unggulan
                </p>
                <h3 className="mt-4 text-3xl font-semibold text-[var(--lotus-ink)]">{project.name}</h3>
                <p className="mt-4 text-sm leading-8 text-[var(--lotus-muted)]">{project.description}</p>
                <TechTags items={project.techStack} projectId={project.id} />
              </div>
              <div className={`relative min-h-[280px] overflow-hidden rounded-[1.5rem] ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${project.imageUrl})` }}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ExperienceTimeline({ portfolio }: Readonly<{ portfolio: PortfolioBundle }>) {
  return (
    <section className="bg-[var(--lotus-surface-alt)] px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-5xl">
        <SectionTitle title="Pengalaman" subtitle="Riwayat kerja yang menunjukkan kedalaman peran." />
        <div className="mt-8 space-y-6">
          {portfolio.experiences.map((item) => (
            <article
              key={item.id}
              className="rounded-[1.75rem] border border-[var(--lotus-border)] bg-[var(--lotus-surface)] p-6"
            >
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-[var(--lotus-ink)]">{item.position}</h3>
                  <p className="text-sm text-[var(--lotus-muted)]">{item.company}</p>
                </div>
                <span className="text-sm font-medium text-[var(--lotus-accent)]">{item.duration}</span>
              </div>
              <p className="mt-4 text-sm leading-7 text-[var(--lotus-muted)]">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ExperienceCards({ portfolio }: Readonly<{ portfolio: PortfolioBundle }>) {
  return (
    <section className="px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <SectionTitle title="Experience" subtitle="Presentasi pengalaman dalam grid yang lebih cepat dipindai." />
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {portfolio.experiences.map((item) => (
            <article
              key={item.id}
              className="rounded-[1.75rem] border border-[var(--lotus-border)] bg-[var(--lotus-surface)] p-6"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--lotus-accent)]">
                {item.duration}
              </p>
              <h3 className="mt-3 text-xl font-semibold text-[var(--lotus-ink)]">{item.position}</h3>
              <p className="mt-1 text-sm text-[var(--lotus-muted)]">{item.company}</p>
              <p className="mt-4 text-sm leading-7 text-[var(--lotus-muted)]">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SkillsCloud({ portfolio }: Readonly<{ portfolio: PortfolioBundle }>) {
  return (
    <section className="px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-5xl">
        <SectionTitle title="Skills" subtitle="Keahlian inti yang paling relevan dengan pekerjaan Anda." />
        <div className="mt-8 flex flex-wrap gap-3">
          {portfolio.skills.map((skill) => (
            <span
              key={skill.id}
              className="rounded-full border border-[var(--lotus-border)] bg-[var(--lotus-surface-alt)] px-4 py-2 text-sm font-medium text-[var(--lotus-ink)]"
            >
              {skill.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SkillsBars({ portfolio }: Readonly<{ portfolio: PortfolioBundle }>) {
  return (
    <section className="px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-5xl">
        <SectionTitle title="Core Skills" subtitle="Format bar untuk memberi ritme visual yang berbeda." />
        <div className="mt-8 space-y-4">
          {portfolio.skills.map((skill, index) => (
            <div key={skill.id}>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium text-[var(--lotus-ink)]">{skill.name}</span>
                <span className="text-xs text-[var(--lotus-muted)]">{85 - index * 5}%</span>
              </div>
              <div className="h-3 rounded-full bg-[var(--lotus-accent-soft)]">
                <div
                  className="h-3 rounded-full bg-[var(--lotus-accent)]"
                  style={{ width: `${Math.max(55, 85 - index * 5)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactPanel({ portfolio }: Readonly<{ portfolio: PortfolioBundle }>) {
  const links = getContactLinks(portfolio);

  return (
    <section className="bg-[var(--lotus-panel)] px-6 py-16 text-[var(--lotus-panel-ink)] sm:px-10 lg:px-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-display text-3xl font-semibold">Kontak</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {links.map((link) => {
            const Icon = link.icon;

            return (
              <Link
                key={link.label}
                href={link.href || "#"}
                className="flex items-center justify-between rounded-[1.5rem] border border-white/10 bg-white/5 px-5 py-4"
              >
                <span className="flex items-center gap-3 text-sm font-medium">
                  {Icon ? <Icon className="size-4 text-[var(--lotus-accent)]" /> : null}
                  {link.label}
                </span>
                <span className="truncate text-sm opacity-80">{link.href}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ContactMinimal({ portfolio }: Readonly<{ portfolio: PortfolioBundle }>) {
  const links = getContactLinks(portfolio);

  return (
    <section className="border-t border-[var(--lotus-border)] bg-[var(--lotus-surface)] px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-5xl">
        <SectionTitle title="Kontak" subtitle="Cara tercepat untuk terhubung." />
        <div className="mt-8 flex flex-wrap gap-3">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href || "#"}
              className="rounded-full border border-[var(--lotus-border)] bg-[var(--lotus-surface-alt)] px-4 py-3 text-sm font-semibold text-[var(--lotus-ink)]"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSplit({ portfolio }: Readonly<{ portfolio: PortfolioBundle }>) {
  const links = getContactLinks(portfolio);

  return (
    <section className="px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto grid max-w-6xl gap-6 rounded-[2rem] border border-[var(--lotus-border)] bg-[var(--lotus-surface)] p-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--lotus-accent)]">
            Let&apos;s connect
          </p>
          <h2 className="mt-4 text-4xl font-semibold text-[var(--lotus-ink)]">
            Siap berdiskusi untuk proyek, kolaborasi, atau peluang baru.
          </h2>
        </div>
        <div className="grid gap-3">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href || "#"}
              className="rounded-[1.25rem] border border-[var(--lotus-border)] bg-[var(--lotus-surface-alt)] px-5 py-4 text-sm font-semibold text-[var(--lotus-ink)]"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionTitle({
  title,
  subtitle,
}: Readonly<{ title: string; subtitle: string }>) {
  return (
    <>
      <h2 className="font-display text-3xl font-semibold text-[var(--lotus-ink)]">{title}</h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--lotus-muted)]">{subtitle}</p>
    </>
  );
}

function PrimaryLinks({
  portfolio,
  centered,
  dark,
}: Readonly<{ portfolio: PortfolioBundle; centered?: boolean; dark?: boolean }>) {
  return (
    <div className={`mt-8 flex gap-4 ${centered ? "justify-center" : "flex-wrap"}`}>
      <Link
        href={portfolio.contact.linkedin || "#"}
        className={`rounded-full px-5 py-3 text-sm font-semibold ${
          dark
            ? "bg-[var(--lotus-accent)] text-white"
            : "bg-[var(--lotus-ink)] text-white"
        }`}
      >
        LinkedIn
      </Link>
      <Link
        href={portfolio.contact.github || "#"}
        className="rounded-full border border-[var(--lotus-border)] px-5 py-3 text-sm font-semibold text-[var(--lotus-ink)]"
      >
        GitHub
      </Link>
    </div>
  );
}

function TechTags({
  items,
  projectId,
  compact,
}: Readonly<{
  items: string[];
  projectId: string;
  compact?: boolean;
}>) {
  return (
    <div className={`mt-4 flex flex-wrap gap-2 ${compact ? "text-xs" : ""}`}>
      {items.map((item) => (
        <span
          key={`${projectId}-${item}`}
          className="rounded-full bg-[var(--lotus-accent-soft)] px-3 py-1 text-xs font-medium text-[var(--lotus-accent-strong)]"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function getContactLinks(portfolio: PortfolioBundle) {
  return [
    { label: "Email", href: `mailto:${portfolio.contact.email}`, icon: Mail },
    { label: "WhatsApp", href: portfolio.contact.whatsapp, icon: Phone },
    { label: "LinkedIn", href: portfolio.contact.linkedin },
    { label: "GitHub", href: portfolio.contact.github },
    { label: "Instagram", href: portfolio.contact.instagram },
  ].filter((item) => item.href);
}
