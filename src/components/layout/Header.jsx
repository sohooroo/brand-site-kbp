import React, { useEffect, useState } from 'react'
import './Header.css'
import Logo from '../common/Logo'
import { useTranslation } from 'react-i18next'
import { MENU_IDS } from '../../constants'

const menuIds = MENU_IDS

const Header = () => {

    const { t, i18n } = useTranslation()

    const [scrolled, setScrolled] = useState(false)

    // Hero 영역을 지나면 scrolled = true
    useEffect(() => {
        const onScroll = () => {
            const hero = document.querySelector('.hero')
            const limit = hero ? hero.offsetHeight - 80 : 0 // 80 = 헤더 높이
            setScrolled(window.scrollY > limit)
        }

        onScroll()
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const menus = t('header.menus',{
        returnObjects:true
    })

    const changeLang = (lang)=>{
        if(lang == i18n.language) return

        const html = document.documentElement

        html.classList.add('lang-fade')
        setTimeout(()=>{
            i18n.changeLanguage(lang)
            localStorage.setItem('lang',lang)
            html.lang = lang
            html.classList.remove('lang-fade')
        },250)
    }

    return (
        <header className={scrolled ? 'header scrolled' : 'header'}>
            <div className="inner">
                <Logo className="header-logo"/>
                <nav>
                    <ul className="gnb">
                        {menus.map((menu, index)=>(
                            <li key={index}>
                                <a href={`#${menuIds[index]}`}>{menu}</a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <div className="lang">
                    <button type='button'
                        className={i18n.language == 'ko'? 'active':''}
                        onClick={()=>changeLang('ko')}
                    >KOR</button>
                    <button type='button'
                        className={i18n.language == 'en'? 'active':''}
                        onClick={()=>changeLang('en')}
                    >ENG</button>
                </div>
            </div>
        </header>
    )
}

export default Header