import { Category } from "./Category";
import { Element } from "./ElementCategory";
import { imagePlay, livePrograms } from "./CategorysVariable";

export function LiveCategory() {

    return(
        <Category title="Эфир">
            {livePrograms.map((e, index) => <Element key={index} nameElement={e.nameElement} addInfo={e.addInfo}><img src={imagePlay}/></Element>)}
        </Category>
    )
}
/**
 * категория Эфир
 * Все переменные я перенес для удобства в файл CategoryVariables
 * мне показалось так будет лучше
 */