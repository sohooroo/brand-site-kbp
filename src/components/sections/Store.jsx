import { useTranslation } from 'react-i18next'
import './Store.css'
import SectionTitle from '../common/SectionTitle'
import Button from '../common/Button'
import useReveal from '../../hooks/useReveal'

const StoreItem = ({ item, index, buttonText }) => {
    const ref = useReveal()

    return (
        <li ref={ref} className="store-item">
            <div className={`thumb reveal ${index % 2 === 0 ? 'from-left' : 'from-right'}`}>
                <img src={`/images/store-${index + 1}.jpg`} alt={item.title} />
            </div>
            <div className="text">
                <h3 className="reveal" style={{ '--delay': '0.2s' }}>{item.title}</h3>
                <p className="desc reveal" style={{ '--delay': '0.4s' }}>{item.desc}</p>
                <div className="reveal" style={{ '--delay': '0.6s' }}>
                    <Button>{buttonText}</Button>
                </div>
            </div>
        </li>
    )
}

const Store = () => {
    const { t } = useTranslation()
    const items = t('store.items', { returnObjects: true })

    return (
        <section id="store" className="section store">
            <div className="inner">
                <SectionTitle eyebrow="STORE">{t('store.title')}</SectionTitle>
                <ul className="store-list">
                    {items.map((item, i) => (
                        <StoreItem key={i} item={item} index={i} buttonText={t('store.button')} />
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default Store