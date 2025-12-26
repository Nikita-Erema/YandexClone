import { Category } from "./Category";
interface weatherInterface {
    weather: string,
    weatherImg?: string
}

export function Weather({weather, weatherImg}: weatherInterface) {
    return(
        <Category title="Погода">
            <div className="weather-category">
                <img src={weatherImg} alt={weather} className="image-weather-category"/>
                <h2>+17</h2>
                <p className="weather-degrees">Утром +17, днём +20</p>
            </div>
        </Category>
    )
}
/**
 * компонент Погода
 */
