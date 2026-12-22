import React, { useEffect, useState } from 'react'
import './Header.css'
import Logo from '../common/Logo'
import { useTranslation } from 'react-i18next'
import { MENU_IDS } from '../../constants'

const menuIds = MENU_IDS

const Header = () => {

    const { t, i18n } = useTranslation()

    const [scrolled, setScrolled] = useState(false)
    const [isOpen, setIsOpen] = useState(false)

    const closeMenu = () => setIsOpen(false)

    useEffect(()=>{
        if(!isOpen) return

        const html = document.documentElement
        html.classList.add('menu-open')
        
        const onKeyDown=(e)=>{
            if(e.key === 'Escape') setIsOpen(false)
        }
        const onResize=()=>{
            if(window.innerWidth > 1024) setIsOpen(false)
        }

        window.addEventListener('keydown', onKeyDown)
        window.addEventListener('resize', onResize)

        return ()=>{
            html.classList.remove('menu-open')
            window.removeEventListener('keydown', onKeyDown)
            window.removeEventListener('resize', onResize)
        }
    },[isOpen])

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

    const langButtons=(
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
    )

    return (
        <>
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
                {langButtons}
                <button type='button'
                    className={isOpen ? 'menu-btn open':'menu-btn'}
                    aria-label={isOpen ? '메뉴 닫기':'메뉴 열기'}
                    aria-expanded={isOpen}
                    onClick={()=>setIsOpen((prev)=>!prev)}
                >
                    <span/>
                    <span/>
                </button>
            </div>
        </header>
        <div className={isOpen ? 'm-menu open':'m-menu'}>
            <ul className="m-gnb">
                {menus.map((menu, index)=>(
                    <li key={menuIds[index]} style={{'--i':index}}>
                        <a href={`#${menuIds[index]}`}
                        onClick={closeMenu}>
                            {menu}
                            <span className='arrow'>→</span>
                        </a>
                    </li>
                ))}
            </ul>
            <div className="m-bottom">
                {langButtons}
                <small>2026 KITTYBUNNYPONY</small>
            </div>
        </div>
        </>
    )
}

export default Header