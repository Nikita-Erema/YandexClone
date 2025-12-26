interface sectionInterface {
    date: string
    sections: string[]
}

export function Section({date, sections}: sectionInterface) {
    return(
        <nav className="sections-nav">
            {sections.map((e) => <h2 key={e}>{e}</h2>)}
            <span>{date}</span>
        </nav>   
    )
}
/**
 * компонент шапки 
 */