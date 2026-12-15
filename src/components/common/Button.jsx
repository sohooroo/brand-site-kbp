// 밑줄 텍스트 버튼 (더 보기 / 자세히 보기). href가 있으면 a, 없으면 button
const Button = ({ href, light = false, className = '', children, ...rest }) => {
    const cls = `btn-link ${light ? 'light' : ''} ${className}`.trim()

    return href
        ? <a href={href} className={cls} {...rest}>{children}</a>
        : <button type="button" className={cls} {...rest}>{children}</button>
}

export default Button
