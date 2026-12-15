import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import './Footer.css'
import Logo from '../common/Logo'
import { MENU_IDS } from '../../constants'

const Footer = () => {
    const { t } = useTranslation()
    const menus = t('footer.menus', { returnObjects: true })
    const email = t('footer.email')
    const [showTop, setShowTop] = useState(false)

    useEffect(() => {
        const onScroll = () => setShowTop(window.scrollY > 400)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <footer className="footer">
            <div className="inner">
                <Logo className="footer-logo" />
                <ul className="footer-menu">
                    {menus.map((menu, i) => (
                        <li key={i}>
                            <a href={`#${MENU_IDS[i]}`}>{menu}</a>
                        </li>
                    ))}
                </ul>
                <p className="company">
                    {t('footer.company')}
                    <a href={`mailto:${email}`}>{email}</a>
                </p>
                <p className="info">{t('footer.info')}</p>
            </div>
            <button type="button"
                className={showTop ? 'top-btn show' : 'top-btn'}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                aria-label="TOP"
            >▲</button>
        </footer>
    )
}

export default Footer
