import { Navigation } from "./Search/Navigation";
import { nav } from "./Search/SearchVariables";
import './Search/Search.css'
import { SearchInput } from "./Search/SearchInput";

export function Search() {

    return (
        <>
            <div className="search-nav">
                {nav.map((e, index) => <Navigation key={index} text={e}></Navigation>)}
            </div>
            <SearchInput></SearchInput>
        </>
    )
}
/**
 * главный компонент который содержит часть с поисковиком
 * все компоненты в папке Search
 */