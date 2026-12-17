import { socialMediaSectionData } from '../data';
import { FadeIn } from './FadeIn';
import { AnimatedCounter } from './AnimatedCounter';
import {
  Instagram,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  CalendarDays,
  BarChart3,
  MessageCircle,
  Share2,
  Trophy
} from 'lucide-react';
import { motion } from 'motion/react';

export function SocialMediaSection() {
  const {
    overview,
    first50Days,
    fullProjectImpact,
    beforeAfter,
    topPosts,
    formatsAndEngagement,
    learnings,
    strategy2027,
    editorialCalendar,
    checklist
  } = socialMediaSectionData;

  return (
    <section
      id="social-media-2027"
      className="py-24 md:py-32 px-6 md:px-14 bg-brand-surface/35 text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header */}
        <FadeIn>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold mb-3">
            {socialMediaSectionData.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4 text-balance">
            {socialMediaSectionData.title}
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-3xl leading-relaxed">
            {socialMediaSectionData.subtitle}
          </p>
        </FadeIn>

        {/* 1. Headline 2026 Organic Numbers + 4 KPIs + Project Deliveries & Gross Revenue */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <FadeIn
            delay={0.04}
            className="lg:col-span-5 bg-brand-black/92 border border-brand-gold/35 rounded-[16px] p-7 md:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-3">
                <Instagram className="w-4 h-4 text-brand-gold" />
                <span>@recantodapizza__ · 20 semanas</span>
              </div>

              <div className="text-4xl sm:text-6xl font-heading font-bold text-brand-gold-light tracking-tight tabular-nums mb-2">
                <AnimatedCounter value={overview.featuredNumber} decimals={0} />
              </div>
              <p className="text-base font-medium text-brand-ivory/90 mb-6">
                {overview.featuredLabel}
              </p>

              <div className="grid grid-cols-2 gap-3 pt-5 border-t border-brand-gold/15">
                {overview.kpis.map((kpi) => (
                  <div
                    key={kpi.label}
                    className="bg-brand-surface/75 border border-brand-gold/15 rounded-[10px] p-3.5"
                  >
                    <div className="text-xl font-heading font-bold text-brand-gold-light tabular-nums">
                      {kpi.value}
                    </div>
                    <div className="text-[11px] text-brand-ivory/75 mt-0.5 leading-snug">
                      {kpi.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-[11px] text-brand-ivory/60 leading-relaxed mt-5 pt-4 border-t border-brand-gold/10">
              {overview.footnote}
            </p>
          </FadeIn>

          <FadeIn
            delay={0.08}
            className="lg:col-span-7 bg-brand-black/92 border border-brand-gold/25 rounded-[16px] p-7 md:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-5">
                <Sparkles className="w-4 h-4 text-brand-gold" />
                <span>O Que Mudou com o Trabalho da V4</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {overview.deliveries2026.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-baseline gap-3 bg-brand-surface/65 border border-brand-gold/15 rounded-[10px] px-4 py-3"
                  >
                    <span className="text-2xl font-heading font-bold text-brand-gold-light tabular-nums shrink-0">
                      {item.number}
                    </span>
                    <span className="text-xs text-brand-ivory/85 leading-snug">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5 pt-4 border-t border-brand-gold/15">
                {beforeAfter.map((row) => (
                  <div
                    key={row.before}
                    className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1.2fr] items-center gap-2 text-xs py-1.5 border-b border-brand-gold/10 last:border-b-0"
                  >
                    <span className="text-brand-ivory/65">{row.before}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-brand-gold hidden sm:block" />
                    <span className="font-semibold text-brand-gold-light">{row.after}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-brand-gold/20 flex flex-wrap items-baseline justify-between gap-3">
              <div className="text-2xl sm:text-3xl font-heading font-bold text-brand-gold-light tabular-nums">
                {overview.businessImpact.value}
              </div>
              <p className="text-xs text-brand-ivory/75 max-w-md leading-relaxed">
                {overview.businessImpact.detail}
              </p>
            </div>
          </FadeIn>
        </div>

        {/* 2. First 50 Days + Full Project Weight + Monthly Progression */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <FadeIn
            delay={0.05}
            className="lg:col-span-5 bg-brand-black/92 border border-brand-gold/25 rounded-[16px] p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-2">
                <TrendingUp className="w-4 h-4 text-brand-gold" />
                <span>Primeiros 50 dias</span>
              </div>
              <h3 className="text-xl font-heading font-bold text-brand-ivory mb-6 leading-snug">
                {first50Days.title}
              </h3>

              <div className="space-y-5">
                {first50Days.metrics.map((m) => (
                  <div key={m.label} className="space-y-2">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-brand-ivory/85">
                        {m.label}
                      </span>
                      <span className="text-lg font-heading font-bold text-brand-gold-light tabular-nums">
                        {m.growth}
                      </span>
                    </div>
                    <div className="space-y-1.5 text-[11px] tabular-nums">
                      <div className="flex items-center gap-2">
                        <span className="w-16 text-brand-ivory/60">sem a V4</span>
                        <div className="flex-1 h-2 bg-brand-surface rounded-[3px] overflow-hidden">
                          <div style={{ width: `${m.beforeShare}%` }} className="h-full bg-brand-ivory/35 rounded-[3px]" />
                        </div>
                        <span className="w-14 text-right text-brand-ivory/75">{m.before}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-16 text-brand-gold">com a V4</span>
                        <div className="flex-1 h-2 bg-brand-surface rounded-[3px] overflow-hidden">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true, margin: '-30px' }}
                            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                            style={{ width: `${m.afterShare}%`, transformOrigin: 'left' }}
                            className="h-full bg-brand-gold rounded-[3px]"
                          />
                        </div>
                        <span className="w-14 text-right font-bold text-brand-gold-light">{m.after}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-[11px] text-brand-ivory/60 leading-relaxed mt-6 pt-4 border-t border-brand-gold/10">
              {first50Days.note}
            </p>
          </FadeIn>

          <FadeIn
            delay={0.09}
            className="lg:col-span-7 bg-brand-black/92 border border-brand-gold/25 rounded-[16px] p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-2">
                <BarChart3 className="w-4 h-4 text-brand-gold" />
                <span>Projeto Inteiro &amp; Evolução Mensal</span>
              </div>
              <h3 className="text-xl font-heading font-bold text-brand-ivory mb-5 leading-snug">
                {fullProjectImpact.title}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 pb-6 border-b border-brand-gold/15">
                <div className="sm:col-span-5 bg-brand-surface/75 border border-brand-gold/20 rounded-[12px] p-4 flex flex-col justify-between">
                  <div className="text-[11px] text-brand-ivory/75 leading-snug mb-3">
                    {fullProjectImpact.shareLabel}
                  </div>
                  <div className="flex items-baseline justify-between gap-2 tabular-nums">
                    <div>
                      <div className="text-2xl font-heading font-bold text-brand-ivory/50">
                        {fullProjectImpact.shareBefore}
                      </div>
                      <div className="text-[10px] uppercase tracking-wider text-brand-ivory/55">
                        antes da V4
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-brand-gold" />
                    <div className="text-right">
                      <div className="text-4xl font-heading font-bold text-brand-gold-light">
                        {fullProjectImpact.shareAfter}
                      </div>
                      <div className="text-[10px] uppercase tracking-wider text-brand-gold">
                        com a V4
                      </div>
                    </div>
                  </div>
                </div>

                <div className="sm:col-span-7 grid grid-cols-2 gap-x-4 gap-y-2 text-xs tabular-nums content-center">
                  {fullProjectImpact.deltas.map((d) => (
                    <div
                      key={d.label}
                      className="flex items-baseline justify-between gap-2 py-1 border-b border-brand-gold/10"
                    >
                      <span className="text-brand-ivory/75 truncate">{d.label}</span>
                      <span
                        className={`font-bold shrink-0 ${
                          d.positive ? 'text-brand-gold-light' : 'text-brand-ivory/55'
                        }`}
                      >
                        {d.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5">
                {fullProjectImpact.monthlyProgression.map((prog) => (
                  <div
                    key={prog.title}
                    className="bg-brand-surface/55 border border-brand-gold/15 rounded-[12px] p-4"
                  >
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-brand-gold">
                        {prog.title}
                      </span>
                      <span className="text-lg font-heading font-bold text-brand-gold-light tabular-nums">
                        {prog.highlight}
                      </span>
                    </div>
                    <p className="text-[10px] text-brand-ivory/65 mb-3">{prog.detail}</p>
                    <div className="grid grid-cols-4 gap-1.5 text-center tabular-nums">
                      {prog.steps.map((s, idx) => (
                        <div
                          key={s.month}
                          className={`rounded-[6px] py-1.5 px-1 ${
                            idx === prog.steps.length - 1
                              ? 'bg-brand-gold/20 border border-brand-gold/40'
                              : 'bg-brand-black/60'
                          }`}
                        >
                          <div className="text-[11px] font-bold text-brand-gold-light">
                            {s.value}
                          </div>
                          <div className="text-[10px] text-brand-ivory/60">{s.month}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-[11px] text-brand-ivory/60 leading-relaxed mt-5 pt-4 border-t border-brand-gold/10">
              {fullProjectImpact.footnote}
            </p>
          </FadeIn>
        </div>

        {/* 3. Top 5 Posts + Formats & Engagement Drivers */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <FadeIn
            delay={0.05}
            className="lg:col-span-6 bg-brand-black/92 border border-brand-gold/25 rounded-[16px] p-7"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-2">
              <Trophy className="w-4 h-4 text-brand-gold" />
              <span>Alcance Orgânico por Post</span>
            </div>
            <h3 className="text-2xl font-heading font-bold text-brand-ivory mb-1">
              {topPosts.title}
            </h3>
            <p className="text-xs text-brand-ivory/70 mb-6">{topPosts.subtitle}</p>

            <div className="space-y-3">
              {topPosts.items.map((post) => (
                <div
                  key={post.rank}
                  className="bg-brand-surface/65 border border-brand-gold/15 rounded-[12px] p-4 flex items-start justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[11px] font-mono font-bold text-brand-gold">
                        {post.rank}
                      </span>
                      <h4 className="text-sm font-bold text-brand-ivory">{post.title}</h4>
                    </div>
                    <p className="text-xs text-brand-ivory/75 mb-1">{post.subtitle}</p>
                    <p className="text-[11px] text-brand-gold/85 tabular-nums">{post.stats}</p>
                  </div>
                  <div className="text-right shrink-0 tabular-nums">
                    <div className="text-xl font-heading font-bold text-brand-gold-light">
                      {post.views}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-brand-ivory/60">
                      views
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-brand-gold-light/90 bg-brand-surface/80 border border-brand-gold/25 rounded-[10px] p-3.5 mt-4 leading-relaxed">
              {topPosts.storyHighlight}
            </p>
          </FadeIn>

          <FadeIn
            delay={0.09}
            className="lg:col-span-6 bg-brand-black/92 border border-brand-gold/25 rounded-[16px] p-7 flex flex-col justify-between"
          >
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-2">
                Formatos &amp; Alavancas de Engajamento
              </div>
              <h3 className="text-2xl font-heading font-bold text-brand-ivory mb-5">
                Carrossel é o que mais engaja. Reels precisa de gancho melhor.
              </h3>

              <div className="space-y-3.5 mb-6">
                {formatsAndEngagement.formats.map((f) => (
                  <div
                    key={f.name}
                    className="bg-brand-surface/65 border border-brand-gold/15 rounded-[12px] p-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5 tabular-nums">
                      <div className="flex items-baseline gap-2">
                        <span className="text-base font-heading font-bold text-brand-gold-light">
                          {f.name}
                        </span>
                        <span className="text-[11px] text-brand-ivory/60">({f.posts})</span>
                      </div>
                      <div className="text-xs font-semibold text-brand-ivory/90">
                        <span className="text-brand-gold-light">{f.viewsPerPost}</span> views/post ·{' '}
                        <span className="text-brand-gold-light">{f.engagement}</span> engaj.
                      </div>
                    </div>
                    <p className="text-xs text-brand-ivory/75 mb-2">{f.note}</p>
                    <div className="text-[11px] font-semibold text-brand-gold tabular-nums">
                      Mix do calendário: {f.mix2026} (2026) → {f.mix2027} (2027)
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-brand-gold/15">
              <div className="bg-brand-surface/75 border border-brand-gold/20 rounded-[12px] p-4">
                <div className="flex items-center gap-2 text-brand-gold mb-1">
                  <Share2 className="w-4 h-4" />
                  <span className="text-2xl font-heading font-bold text-brand-gold-light tabular-nums">
                    {formatsAndEngagement.sharesHighlight.percent}
                  </span>
                </div>
                <div className="text-xs font-bold text-brand-ivory mb-1">
                  {formatsAndEngagement.sharesHighlight.title}
                </div>
                <p className="text-[11px] text-brand-ivory/70 leading-relaxed">
                  {formatsAndEngagement.sharesHighlight.detail}
                </p>
              </div>

              <div className="bg-brand-surface/75 border border-brand-gold/20 rounded-[12px] p-4">
                <div className="flex items-center gap-2 text-brand-gold mb-1">
                  <MessageCircle className="w-4 h-4" />
                  <span className="text-2xl font-heading font-bold text-brand-gold-light tabular-nums">
                    {formatsAndEngagement.commentsHighlight.percent}
                  </span>
                </div>
                <div className="text-xs font-bold text-brand-ivory mb-1">
                  {formatsAndEngagement.commentsHighlight.title}
                </div>
                <p className="text-[11px] text-brand-ivory/70 leading-relaxed">
                  {formatsAndEngagement.commentsHighlight.detail}
                </p>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* 4. Social Media Learnings (O que 2026 ensinou) */}
        <FadeIn delay={0.06}>
          <div className="bg-brand-black/92 border border-brand-gold/30 rounded-[16px] p-7 md:p-8">
            <div className="pb-5 mb-6 border-b border-brand-gold/20">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-2">
                O Que 2026 Ensinou no Orgânico
              </p>
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-brand-gold-light text-balance">
                {learnings.mantra}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Funcionou, vamos repetir</span>
                </div>
                {learnings.repeat.map((item) => (
                  <div key={item.title} className="pt-3 border-t border-brand-gold/10 first:pt-0 first:border-t-0">
                    <div className="text-sm font-bold text-brand-ivory">{item.title}</div>
                    <p className="text-xs text-brand-ivory/75 mt-0.5 leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Ajustar em 2027</span>
                </div>
                {learnings.adjust.map((item) => (
                  <div key={item.title} className="pt-3 border-t border-brand-gold/10 first:pt-0 first:border-t-0">
                    <div className="text-sm font-bold text-brand-ivory">{item.title}</div>
                    <p className="text-xs text-brand-ivory/75 mt-0.5 leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>

        {/* 5. 2027 Editorial Strategy: 5 Pillars + Weekly Cadence + Monthly Goals */}
        <FadeIn delay={0.07}>
          <div className="bg-brand-black/92 border border-brand-gold/30 rounded-[16px] p-7 md:p-8 space-y-7">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-2">
                <CalendarDays className="w-4 h-4 text-brand-gold" />
                <span>Estratégia Editorial · Jan–Abr/2027</span>
              </div>
              <h3 className="text-2xl font-heading font-bold text-brand-ivory">
                {strategy2027.pillarsTitle}
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {strategy2027.pillars.map((pillar) => (
                <div
                  key={pillar.name}
                  className="bg-brand-surface/75 border border-brand-gold/20 rounded-[12px] p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xl font-heading font-bold text-brand-gold-light tabular-nums mb-1">
                      {pillar.count}
                    </div>
                    <h4 className="text-base font-heading font-bold text-brand-ivory mb-2">
                      {pillar.name}
                    </h4>
                    <p className="text-xs text-brand-ivory/80 leading-relaxed mb-3">
                      {pillar.desc}
                    </p>
                  </div>
                  <div className="pt-2.5 border-t border-brand-gold/15 text-[11px] text-brand-gold">
                    <span className="uppercase tracking-wider block text-[10px] text-brand-ivory/60">
                      Medimos por
                    </span>
                    {pillar.kpi}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 border-t border-brand-gold/20">
              <div className="lg:col-span-6 space-y-3">
                <h4 className="text-lg font-heading font-bold text-brand-gold-light">
                  {strategy2027.cadence.title}
                </h4>
                <p className="text-sm text-brand-ivory/90 font-medium">
                  {strategy2027.cadence.weekSchedule}
                </p>
                <p className="text-xs text-brand-ivory/75 leading-relaxed bg-brand-surface/65 border border-brand-gold/15 rounded-[10px] p-3.5">
                  {strategy2027.cadence.storiesDetail}
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="text-[11px] font-bold uppercase tracking-wider text-brand-gold mb-3">
                  Metas por mês (proposta 2027)
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 tabular-nums">
                  {strategy2027.cadence.monthlyGoals.map((g) => (
                    <div
                      key={g.metric}
                      className="bg-brand-surface/75 border border-brand-gold/20 rounded-[10px] p-3"
                    >
                      <div className="text-[11px] text-brand-ivory/75 leading-snug mb-2">
                        {g.metric}
                      </div>
                      <div className="text-[11px] text-brand-ivory/55">
                        {g.avg2026} →
                      </div>
                      <div className="text-lg font-heading font-bold text-brand-gold-light">
                        {g.goal2027}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* 6. Editorial Calendar Jan–Apr 2027 */}
        <FadeIn delay={0.08}>
          <div className="space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-2">
                Calendário Editorial &amp; Desafios do Mês · Jan–Abr/2027
              </p>
              <h3 className="text-2xl sm:text-3xl font-heading font-bold text-brand-ivory">
                49 posts programados com desafios mensais de terça a quinta
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {editorialCalendar.map((cal) => (
                <div
                  key={cal.month}
                  className="bg-brand-black/92 border border-brand-gold/25 rounded-[16px] p-6 md:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2 pb-3 mb-4 border-b border-brand-gold/15">
                      <h4 className="text-2xl font-heading font-bold text-brand-gold-light">
                        {cal.month}
                      </h4>
                      <span className="text-xs font-bold uppercase tracking-wider text-brand-gold tabular-nums">
                        {cal.postsCount}
                      </span>
                    </div>

                    <p className="text-sm font-semibold text-brand-ivory mb-4">
                      {cal.theme}
                    </p>

                    <div className="bg-brand-surface/75 border border-brand-gold/25 rounded-[12px] p-4 mb-4">
                      <div className="text-xs font-bold uppercase tracking-wider text-brand-gold mb-1">
                        {cal.challengeTitle}
                      </div>
                      <p className="text-xs text-brand-ivory/85 leading-relaxed">
                        {cal.challengeRule}
                      </p>
                      <p className="text-[11px] text-brand-gold-light mt-2 pt-2 border-t border-brand-gold/15">
                        No tráfego pago: {cal.paidSync}
                      </p>
                    </div>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-brand-ivory/80 tabular-nums">
                      {cal.posts.map((post) => (
                        <li key={post} className="flex gap-1.5 leading-snug">
                          <span className="text-brand-gold font-bold">·</span>
                          <span>{post}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* 7. Social Media Operational Checklist */}
        <FadeIn delay={0.09}>
          <div>
            <div className="mb-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-1.5">
                Checklist Operacional · Social Media
              </p>
              <h3 className="text-2xl font-heading font-bold text-brand-ivory">
                Para voltar em 05/01 com tudo pronto
              </h3>
            </div>

            <div className="bg-brand-black/92 border border-brand-gold/25 rounded-[14px] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-brand-gold/20 bg-brand-surface/80 text-[11px] uppercase tracking-[0.16em] text-brand-gold">
                      <th className="py-4 px-6 font-bold">Quando</th>
                      <th className="py-4 px-6 font-bold">Quem</th>
                      <th className="py-4 px-6 font-bold">Entrega / Aprovação</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-gold/10 text-sm tabular-nums">
                    {checklist.map((item) => (
                      <tr
                        key={`${item.when}-${item.who}-${item.action}`}
                        className="hover:bg-brand-gold/[0.04] transition-colors align-top"
                      >
                        <td className="py-4 px-6 font-heading font-bold text-brand-gold-light whitespace-nowrap">
                          {item.when}
                        </td>
                        <td className="py-4 px-6 text-brand-gold font-semibold whitespace-nowrap">
                          {item.who}
                        </td>
                        <td className="py-4 px-6 text-brand-ivory/90 leading-relaxed">
                          {item.action}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
