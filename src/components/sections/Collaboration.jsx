import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import './Collaboration.css'
import SectionTitle from '../common/SectionTitle'

const Collaboration = () => {
    const { t } = useTranslation()
    const items = t('collabo.items', { returnObjects: true })
    const [current, setCurrent] = useState(1)

    const goPrev = () => setCurrent((prev) => Math.max(prev - 1, 0))
    const goNext = () => setCurrent((prev) => Math.min(prev + 1, items.length - 1))

    return (
        <section id="collaboration" className="section collabo">
            <div className="inner head">
                <SectionTitle eyebrow="COLLABORATION">{t('collabo.title')}</SectionTitle>
                <div className="arrows">
                    <button type="button" className="btn-square"
                        onClick={goPrev} disabled={current === 0}
                        aria-label={t('common.prev')}>←</button>
                    <button type="button" className="btn-square"
                        onClick={goNext} disabled={current === items.length - 1}
                        aria-label={t('common.next')}>→</button>
                </div>
            </div>
            <div className="viewport">
                <ul className="track" style={{ '--index': current }}>
                    {items.map((name, i) => (
                        <li key={name} className={i === current ? 'slide active' : 'slide'}>
                            <button type="button"
                                onClick={() => setCurrent(i)}
                                aria-label={i === current ? undefined : t('collabo.goTo', { num: i + 1 })}
                            >
                                <span className="pic">
                                    <img src={`/images/collabo-${i + 1}.jpg`} alt="" />
                                </span>
                                <span className="name">{name}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default Collaboration
