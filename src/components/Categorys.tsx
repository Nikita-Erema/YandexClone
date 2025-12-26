import { TvProgram } from "./Category/TvProgram"
import { MapOfGermany } from "./Category/MapOfGermany"
import { LiveCategory } from "./Category/Live"
import { Weather } from "./Category/Weather"
import { weatherImg } from "./Category/CategorysVariable"
import { VisitedCategory } from "./Category/VisitedCategory"
import './Category/Category.css'

export function Categorys() {
    return (
        <div className="categorys-box">
            <Weather weather="rainy" weatherImg={weatherImg}></Weather>
            <MapOfGermany></MapOfGermany>
            <LiveCategory></LiveCategory>
            <VisitedCategory></VisitedCategory>
            <TvProgram></TvProgram>
        </div>
    )
}
/**
 * главный компонент который содержит часть с разными категориями:
 * Погода, Эфир, Телепрограмма
 * все компоненты в папке Category
 */