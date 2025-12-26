import { Category } from "./Category";
import { Element } from "./ElementCategory";
import { visited } from "./CategorysVariable";

export function VisitedCategory() {
    return (
        <Category title="Посещаемое">
            {visited.map((e, index) => <Element key={index} nameElement={e.nameElement} addInfo={e.addInfo}></Element>)}
        </Category>
    )
}
/**
 * компонент Посещаемое
 */