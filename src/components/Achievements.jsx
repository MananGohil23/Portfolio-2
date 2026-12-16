import { achievements } from '../data/resume'
import PaperCard from './PaperCard'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import Sticker from './Sticker'
import { DoodleArrow, DoodleSquiggle, DoodleStar } from './SvgDefs'

const ACCENT = {
  coral: 'bg-coral',
  mustard: 'bg-mustard',
  cobalt: 'bg-cobalt',
  teal: 'bg-teal',
  plum: 'bg-plum',
}

function AchievementCard({ achievement, index }) {
  const flip = index % 2 === 1
  const accent = ACCENT[achievement.accent] ?? ACCENT.mustard

  return (
    <Reveal tilt={flip ? 1 : -1}>
      <PaperCard
        torn="lg"
        tilt={flip ? 0.8 : -0.8}
        tapes={[
          {
            top: '-0.9rem',
            left: flip ? 'auto' : '1.75rem',
            right: flip ? '1.75rem' : 'auto',
            rotate: flip ? 5 : -5,
          },
          {
            bottom: '-0.8rem',
            left: flip ? '1.75rem' : 'auto',
            right: flip ? 'auto' : '1.75rem',
            rotate: flip ? -4 : 4,
          },
        ]}
        className="p-6 sm:p-10"
      >
        <div className="grid items-center gap-8 md:grid-cols-[auto_1fr] md:gap-12">
          {/* award badge — torn paper layer keeps the lettering crisp */}
          <div className="relative mx-auto w-44 shrink-0 -rotate-3 sm:w-52">
            <div aria-hidden="true" className="paper torn-md absolute inset-0 bg-mustard" />
            <div className="relative z-10 flex flex-col items-center px-5 py-7 text-center text-[#2b1d06]">
              <DoodleStar className="w-6 text-[#2b1d06]/70" />
              <span className="mt-2 font-mono text-[0.65rem] font-bold tracking-[0.28em] uppercase">
                Award
              </span>
              <span className="mt-1 font-display text-4xl leading-[0.9] tracking-wide uppercase sm:text-5xl">
                {achievement.award}
              </span>
              <DoodleSquiggle className="mt-2 w-24 text-[#2b1d06]/50" />
            </div>
          </div>

          {/* details */}
          <div className="text-center md:text-left">
            <div className="flex flex-wrap justify-center gap-2 md:justify-start">
              <Sticker tone="ink" className="-rotate-2 text-[0.7rem] font-bold uppercase">
                {achievement.period}
              </Sticker>
              <Sticker
                tone="paper"
                layerClassName="border border-ink/15"
                className="rotate-1 text-[0.7rem] font-bold uppercase"
              >
                {achievement.organizer}
              </Sticker>
            </div>

            <h3 className="mt-4 font-display text-[clamp(2.2rem,5vw,3.8rem)] leading-[0.95] tracking-tight uppercase">
              {achievement.title}
            </h3>
            <p className="mt-1 font-hand text-2xl text-ink-soft sm:text-3xl">{achievement.event}</p>

            <p className="mt-5 text-[0.97rem] leading-relaxed text-ink-soft">{achievement.summary}</p>

            <ul className="mt-5 grid gap-2.5">
              {achievement.highlights.map((point) => (
                <li
                  key={point}
                  className="flex gap-3 text-left text-[0.95rem] leading-relaxed text-ink-soft"
                >
                  <span className={`mt-2 h-2 w-2 shrink-0 rotate-45 ${accent}`} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PaperCard>
    </Reveal>
  )
}

export default function Achievements() {
  return (
    <section id="achievements" className="relative px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          index="04 — Achievements"
          title="Achievements"
          kicker="Recognition for ideas built fast and polished under pressure."
          accent="mustard"
        />

        <div className="relative grid gap-16 lg:gap-24">
          <DoodleArrow className="pointer-events-none absolute -top-8 right-2 hidden w-24 rotate-[35deg] text-ink/50 lg:block" />
          {achievements.map((achievement, i) => (
            <AchievementCard key={achievement.id} achievement={achievement} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
