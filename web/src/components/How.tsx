import { useI18n } from '../i18n'
import { StepFight, StepKeep, StepLook, StepSign } from './icons'

const STEPS = [
  { Icon: StepLook, title: 'how.s1t', body: 'how.s1b' },
  { Icon: StepFight, title: 'how.s2t', body: 'how.s2b' },
  { Icon: StepSign, title: 'how.s3t', body: 'how.s3b' },
  { Icon: StepKeep, title: 'how.s4t', body: 'how.s4b' },
] as const

export function How() {
  const { t } = useI18n()
  return (
    <section id="how">
      <div className="wrap">
        <div className="section-head reveal">
          <h2>{t('how.title')}</h2>
        </div>
        <ol className="steps">
          {STEPS.map(({ Icon, title, body }, i) => (
            <li className="step reveal" data-delay={String(i % 4)} key={title}>
              <Icon />
              <h3>{t(title)}</h3>
              <p>{t(body)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
