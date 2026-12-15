import { useTranslation } from 'react-i18next'
import './Store.css'
import SectionTitle from '../common/SectionTitle'
import Button from '../common/Button'

const Store = () => {
    const { t } = useTranslation()
    const items = t('store.items', { returnObjects: true })

    return (
        <section id="store" className="section store">
            <div className="inner">
                <SectionTitle eyebrow="STORE">{t('store.title')}</SectionTitle>
                <ul className="store-list">
                    {items.map((item, i) => (
                        <li key={i} className="store-item">
                            <div className="thumb">
                                <img src={`/images/store-${i + 1}.jpg`} alt={item.title} />
                            </div>
                            <div className="text">
                                <h3>{item.title}</h3>
                                <p className="desc">{item.desc}</p>
                                <Button>{t('store.button')}</Button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default Store
