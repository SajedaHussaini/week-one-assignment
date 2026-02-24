export default function Badge({ label, value }) {
    return (
        <div className="Badge">
            <span className="rowlabel">{label}</span>
            <span className="rowvalue">{value}</span>
        </div>
    )
}
