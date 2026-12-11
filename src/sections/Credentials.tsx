import { motion } from 'motion/react';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { certifications, education, type Cert } from '../content/credentials';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Tilt } from '../components/ui/Tilt';
import { cn } from '../lib/cn';

const ease = [0.16, 1, 0.3, 1] as const;

const markText: Record<Cert['mark'], string> = { aws: 'AWS', microsoft: 'MS', oracle: 'OCI', course: 'EDU' };

export function Credentials() {
  return (
    <section id="credentials" aria-labelledby="cred-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeading id="cred-title" index="06" kicker="Education & certifications" title="Credentials," accent="earned." />

        {/* Education */}
        <div className="mt-16 grid gap-4 lg:grid-cols-5">
          {education.map((e, i) => (
            <motion.div
              key={e.school}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.1, ease }}
              className={i === 0 ? 'lg:col-span-3' : 'lg:col-span-2'}
            >
              <Tilt max={5} className="h-full rounded-[2rem]">
                <article className="metal group relative h-full overflow-hidden rounded-[2rem] p-8 md:p-10">
                  <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-crimson/20 blur-3xl transition-opacity duration-700 group-hover:opacity-100 md:opacity-60" />
                  <div className="relative flex items-start justify-between gap-6">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl border border-crimson/40 bg-crimson/10 text-crimson">
                      <GraduationCap className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-ash">{e.period}</span>
                  </div>
                  <h3 className="relative mt-10 font-display text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl">{e.school}</h3>
                  <p className="relative mt-3 text-white/80">{e.degree}</p>
                  <div className="relative mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                    <span className={cn('rounded-full px-3 py-1 font-mono text-xs', i === 0 ? 'bg-crimson text-white shadow-[0_0_24px_-4px_#e50914]' : 'border border-white/15 text-white/80')}>{e.detail}</span>
                    <span className="text-xs text-ash">{e.place}</span>
                  </div>
                </article>
              </Tilt>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c, i) => (
            <motion.li
              key={c.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -8% 0px' }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease }}
            >
              <CertCard c={c} />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CertCard({ c }: { c: Cert }) {
  const body = (
    <>
      <div className="flex items-start justify-between gap-4">
        <span
          aria-hidden="true"
          className={cn(
            'grid h-12 w-12 shrink-0 place-items-center rounded-full border font-mono text-[11px] font-semibold tracking-wider',
            c.mark === 'course' ? 'border-white/20 text-white/70' : 'border-crimson/50 bg-crimson/10 text-white',
          )}
        >
          {markText[c.mark]}
        </span>
        {c.year && <span className="font-mono text-xs text-ash">{c.year}</span>}
      </div>
      <h3 className="mt-6 font-display text-lg font-medium leading-snug text-white">{c.name}</h3>
      <div className="mt-auto flex items-center justify-between pt-6">
        <span className="text-sm text-ash">{c.issuer}</span>
        {c.href && (
          <span className="inline-flex items-center gap-1 text-xs text-white/80 transition-colors group-hover:text-crimson">
            Verify <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        )}
      </div>
      <span aria-hidden="true" className="absolute inset-x-6 bottom-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-crimson to-transparent transition-transform duration-700 group-hover:scale-x-100" />
    </>
  );
  const cls =
    'glass group relative flex h-full min-h-[210px] flex-col rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-crimson/40 hover:shadow-[0_30px_60px_-30px_rgb(229_9_20/0.6)]';
  return c.href ? (
    <a href={c.href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={`${c.name}, issued by ${c.issuer}. Verify credential (opens in a new tab)`}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}
