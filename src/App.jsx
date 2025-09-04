import './App.css'
import ArticleCard from './components/ArticleCard'
import CardSettings from './components/CardSettings'
import PersonCard from './components/PersonCard'

function App() {

  return (
    <main>
      <CardSettings />
      <PersonCard />
      <ArticleCard />
      <PersonCard />
      <ArticleCard />
    </main>
  )
}

export default App
