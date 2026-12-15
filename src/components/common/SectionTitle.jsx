const SectionTitle = ({ eyebrow, children, className = '' }) => (
    <div className={`section-head ${className}`.trim()}>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="section-title">{children}</h2>
    </div>
)

export default SectionTitle
