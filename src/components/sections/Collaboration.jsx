import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import './Collaboration.css'
import SectionTitle from '../common/SectionTitle'

const RANGE = 4 // 현재 슬라이드 앞뒤로 그릴 장 수
const mod = (n, m) => ((n % m) + m) % m // 음수도 0~m-1로 변환

const Collaboration = () => {
    const { t } = useTranslation()
    const items = t('collabo.items', { returnObjects: true })
    const total = items.length

    const [current, setCurrent] = useState(1) // 시작은 두 번째(QUASH)

    const goPrev = () => setCurrent((prev) => prev - 1)
    const goNext = () => setCurrent((prev) => prev + 1)

    // current 기준 앞뒤 RANGE장만 렌더링 (위치 번호 p는 계속 늘거나 줄어들 수 있음)
    const start = current - RANGE
    const positions = Array.from({ length: RANGE * 2 + 1 }, (_, i) => start + i)

    return (
        <section id="collaboration" className="section collabo">
            <div className="inner head">
                <SectionTitle eyebrow="COLLABORATION">{t('collabo.title')}</SectionTitle>
                <div className="arrows">
                    <button type="button" className="btn-square"
                        onClick={goPrev}
                        aria-label={t('common.prev')}>←</button>
                    <button type="button" className="btn-square"
                        onClick={goNext}
                        aria-label={t('common.next')}>→</button>
                </div>
            </div>
            <div className="viewport">
                <ul className="track" style={{ '--index': current, '--start': start }}>
                    {positions.map((p) => {
                        const idx = mod(p, total)
                        return (
                            <li key={p} data-index={idx + 1} className={p === current ? 'slide active' : 'slide'}>
                                <button type="button"
                                    onClick={() => setCurrent(p)}
                                    aria-label={p === current ? undefined : t('collabo.goTo', { num: idx + 1 })}
                                >
                                    <span className="pic">
                                        <img src={`/images/collabo-${idx + 1}.jpg`} alt="" />
                                    </span>
                                    <span className="name">{items[idx]}</span>
                                </button>
                            </li>
                        )
                    })}
                </ul>
            </div>
        </section>
    )
}

export default Collaboration