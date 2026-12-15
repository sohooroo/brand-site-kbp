import { useTranslation } from 'react-i18next'
import './Brand.css'
import SectionTitle from '../common/SectionTitle'

const Brand = () => {
    const { t } = useTranslation()
    const desc = t('brand.desc', { returnObjects: true })

    return (
        <section id="brand" className="section brand">
            <div className="inner">
                <div className="text">
                    <SectionTitle eyebrow="BRAND STORY">{t('brand.title')}</SectionTitle>
                    {desc.map((p, i) => (
                        <p key={i} className="desc">{p}</p>
                    ))}
                </div>
                <div className="pic">
                    <img src="/images/brand.jpg" alt="" />
                </div>
            </div>
        </section>
    )
}

export default Brand
