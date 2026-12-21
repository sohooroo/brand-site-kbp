import { useTranslation } from 'react-i18next'
import './More.css'
import Button from '../common/Button'
import useReveal from '../../hooks/useReveal'

const More = () => {
    const { t } = useTranslation()
    const ref = useReveal()

    return (
        <section id="view-more" ref={ref} className="more">
            <div className="text reveal">
                <h2 className="section-title">{t('more.title')}</h2>
                <p className="desc">{t('more.desc')}</p>
                <Button light>{t('more.button')}</Button>
            </div>
        </section>
    )
}

export default More