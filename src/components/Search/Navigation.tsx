interface navigation {
    text: string
}

export function Navigation({text}: navigation) {
    return (
        <h3 className="nav">{text}</h3>
    )
}