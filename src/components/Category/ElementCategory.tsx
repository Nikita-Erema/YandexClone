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

/**
 * тут общий формат для детей категории
 * @param children первый т.к. где-то картинка стоит первая, где-то время
 */