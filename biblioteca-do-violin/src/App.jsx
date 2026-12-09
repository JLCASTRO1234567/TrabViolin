import { useState } from 'react'
import './Index.css'
import Header from './components/Header'
import FilterBar from './components/FilterBar'
import BookGrid from './components/BookGrid'
import LoanPanel from './components/LoanPanel'
import ReservationPanel from './components/ReservationForm'
import Footer from './components/Footer'
import { generos, livros } from './data/livros'

function App() {
  const [emprestimos, setEmprestimos] = useState([])
  const [buscaGenero, setBuscaGenero] = useState('todos')
  const livroBuscar = buscaGenero == 'todos' ? livros : livros.filter((l) => l.genero == buscaGenero)


  return (
    <>
     <Header emprestimo={emprestimos.length}></Header>
     <main>
      <FilterBar generos={generos} generoBuscar={buscaGenero} setBuscaGenero={setBuscaGenero}></FilterBar>
      <BookGrid livros={livros}></BookGrid>
     </main>
    </>
  )
}

export default App
