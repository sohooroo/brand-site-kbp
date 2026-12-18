import { useTranslation } from 'react-i18next'
import './More.css'
import Button from '../common/Button'

const More = () => {
    const { t } = useTranslation()

    return (
        <section id="view-more" className="more">
            <div className="text" data-aos="fade-up" data-aos-duration="1000">
                <h2 className="section-title">{t('more.title')}</h2>
                <p className="desc">{t('more.desc')}</p>
                <Button light>{t('more.button')}</Button>
            </div>
        </section>
    )
}

export default More
