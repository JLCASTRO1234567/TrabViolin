import { useState } from 'react'
import './Index.css'
import Header from './components/Header'
import FilterBar from './components/FilterBar'

function App() {
  const [emprestimos, setEmprestimos] = useState(0)
  const [buscaGenero, setBuscaGenero] = useState('todos')

  return (
    <>
     <Header emprestimo={emprestimos}></Header>
     <main>
      <p>AAaa</p>
     </main>
    </>
  )
}

export default App
