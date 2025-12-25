interface element {
    nameElement: string
    addInfo?: string
    children?: React.ReactNode
}

export function Element({nameElement, children, addInfo}: element) {
    return (
        <p className="element-category">{children}{nameElement}<span>{addInfo}</span></p>
    )
}