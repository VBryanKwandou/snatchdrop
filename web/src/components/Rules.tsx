import { useI18n } from '../i18n'

const ROWS = ['speed', 'hp', 'prize', 'minions', 'dump', 'skills', 'filter'] as const

export function Rules() {
  const { t } = useI18n()
  return (
    <section id="rules" className="rules">
      <div className="wrap">
        <div className="section-head reveal">
          <h2>{t('rules.title')}</h2>
          <p className="lede">{t('rules.body')}</p>
        </div>
        <table className="rules-table reveal">
          <thead>
            <tr><th scope="col">{t('rules.c1')}</th><th scope="col">{t('rules.c2')}</th><th scope="col">{t('rules.c3')}</th></tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r}>
                <td>{t(`rules.${r}`)}</td>
                <td>{t(`rules.${r}D`)}</td>
                <td>{t(`rules.${r}R`)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
