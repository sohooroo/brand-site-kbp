import { useTranslation } from 'react-i18next'
import './Pattern.css'
import SectionTitle from '../common/SectionTitle'
import Button from '../common/Button'

const Pattern = () => {
    const { t } = useTranslation()
    const items = t('pattern.items', { returnObjects: true })

    return (
        <section id="pattern" className="section pattern">
            <div className="inner">
                <div className="head">
                    <SectionTitle eyebrow="ORIGINAL PATTERN">{t('pattern.title')}</SectionTitle>
                    <Button>{t('pattern.button')}</Button>
                </div>
                <ul className="pattern-list">
                    {items.map((name, i) => (
                        <li key={name} className="pattern-item thumb">
                            <img src={`/images/pattern-${i + 1}.jpg`} alt={name} />
                            <span className="name">{name}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default Pattern
