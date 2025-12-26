interface categorys {
    title: string
    children: React.ReactNode
}


export function Category({title, children}: categorys) {

    return (
        <div>
            <h3 className="title-category">{title}</h3>
            {children}
        </div>
    )
}

/**
 * общий формат для всех категорий 
 * @params title
 * @params children
 */