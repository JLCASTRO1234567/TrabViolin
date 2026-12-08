import FilterBar from "./FilterBar"

export default function Header ({emprestimo}){
    return (
        <header className="flex justify-between bg-white border-b border-black " >
            <div className="flex flex-col items-center">
                <h1 className="text-xl">BIBLIOTECA DIGITAL</h1>
                <span className="hidden text-sm sm:inline">Seja bem vindo!</span>
            </div>
            <FilterBar></FilterBar>
            <div className="flex items-center">
                <p> emprestimos feitos: {emprestimo}</p>
            </div>
        </header>
    )
}