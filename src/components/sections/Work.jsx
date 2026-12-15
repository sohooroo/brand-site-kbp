import { useTranslation } from 'react-i18next'
import './Work.css'
import SectionTitle from '../common/SectionTitle'

const labels = ['Pattern', 'Product', 'KBP® Fabrics', 'Pop-up Store']

const Work = () => {
    const { t, i18n } = useTranslation()
    const items = t('work.items', { returnObjects: true })

    return (
        <section id="our-work" className="section work">
            <div className="inner">
                <SectionTitle eyebrow="OUR WORK">{t('work.title')}</SectionTitle>
                <ul className="work-list">
                    {items.map((item, i) => (
                        <li key={i} className="work-item thumb shade">
                            <img src={`/images/work-${i + 1}.jpg`} alt="" />
                            <div className="info">
                                <strong className="name">{item.name}</strong>
                                {i18n.language === 'ko' && <span className="label">{labels[i]}</span>}
                                <p className="item-desc">{item.desc}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default Work
