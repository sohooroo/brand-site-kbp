import { useTranslation } from 'react-i18next'
import './Brand.css'
import SectionTitle from '../common/SectionTitle'
import useReveal from '../../hooks/useReveal'

const Brand = () => {
    const { t } = useTranslation()
    const desc = t('brand.desc', { returnObjects: true })
    const ref = useReveal()

    return (
        <section id="brand" ref={ref} className="section brand">
            <div className="inner">
                <div className="text reveal" style={{ '--delay': '0.2s' }}>
                    <SectionTitle eyebrow="BRAND STORY">{t('brand.title')}</SectionTitle>
                    {desc.map((p, i) => (
                        <p key={i} className="desc">{p}</p>
                    ))}
                </div>
                <div className="pic reveal" style={{ '--delay': '0.6s' }}>
                    <img src="/images/brand.jpg" alt="" />
                </div>
            </div>
        </section>
    )
}

export default Brand