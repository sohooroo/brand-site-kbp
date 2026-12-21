import { useEffect, useRef } from 'react'

// 요소가 화면에 들어오면 'in-view' 클래스를 붙여줌 (한 번만)
const useReveal = (threshold = 0.2) => {
    const ref = useRef(null)

    useEffect(() => {
        const el = ref.current
        if (!el) return

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                el.classList.add('in-view')
                observer.disconnect()
            }
        }, { threshold })

        observer.observe(el)
        return () => observer.disconnect()
        
    }, [threshold])

    return ref
}

export default useReveal