import { useState } from 'react'
import './Index.css'
import Header from './components/Header'
import FilterBar from './components/FilterBar'

import { generos, livros } from './data/livros'

function App() {
  const [emprestimos, setEmprestimos] = useState([])
  const [buscaGenero, setBuscaGenero] = useState('todos')

  return (
    <>
     <Header emprestimo={emprestimos.length}></Header>
     <main>
      <FilterBar generos={generos} generoBuscar={buscaGenero} setBuscaGenero={setBuscaGenero}></FilterBar>
     </main>
    </>
  )
}

export default App
