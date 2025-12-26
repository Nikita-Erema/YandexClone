import './App.css'
import { Navigation } from './components/Nav'
import { Categorys } from './components/Categorys'
import { Search } from './components/Search'
import { Advertising } from './components/Advertising'

function App() {

  return (
    <>
      <Navigation></Navigation>
      <Search></Search>
      <Advertising imageUrl='public\fastImage.png' alt='Fast'></Advertising>
      <Categorys></Categorys>
    </>
  )
}
/**
 * содержит все компоненты страницы
 * я все переменные перенес в отдельные файлы для каждой папки
 * к примеру в папке Search есть файл SearchVariables
 */

export default App
