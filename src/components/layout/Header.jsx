import React from 'react'
import './Header.css'
import Logo from '../common/Logo'
import { useTranslation } from 'react-i18next'

const menuIds = ["Brand", "Our Work", "Pattern", "Collaboration", "View More", "Store"]

const Header = () => {

    const { t, i18n } = useTranslation()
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
        <header className='header'>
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