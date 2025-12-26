import { Category } from "./Category";
import { Element } from "./ElementCategory";
import { tvPrograms } from "./CategorysVariable";

export function TvProgram() {
    return (
        <Category title="Телепрограмма">
            {tvPrograms.map((e, index) => <Element key={index} nameElement={e.nameElement} addInfo={e?.addInfo}><span>{e.time}</span></Element>)}
        </Category>
    )
}
/**
 * компонент телепрограмма
 */