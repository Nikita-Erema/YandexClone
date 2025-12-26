import { sections } from "./Category/CategorysVariable";
import { Section } from "./Navigation/Sections";
import { news } from "./Navigation/NavigationVariables";
import { News } from "./Navigation/News";
import './Navigation/Navigation.css'

export function Navigation() {

    return (
        <>
            <Section date="31 июля, среда 02 32" sections={sections}></Section>
            {news.map((e, index) => <News key={index} newsText={e.newsText} imageUrl={e.imageUrl}></News>)}
        </>
    )
}
/**
 * главный компонент который содержит шапку, новости
 * все компоненты в папке Navigation
 */