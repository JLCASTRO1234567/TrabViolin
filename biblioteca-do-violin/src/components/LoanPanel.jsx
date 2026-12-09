

export default function LoanPanel ({emprestimosFeitos}){
    
    return (
        <section className="bg-gray-200">
            <div className="text-xl font-semibold">
                <h1>Emprestimos ativos</h1>
            </div>
                {
                    emprestimosFeitos.length === 0 ? 
                    <span>Nenhum emprestimo realizado.</span> :
                    <ul className="flex flex-col gap-2.5">
                        {emprestimosFeitos.map((livro) => (
                        <li key={livro.id}
                            className="">
                            <span>{livro.titulo}</span>
                            <button>devolver</button>
                        </li>
                    ))}
                    </ul>
                }
  
        </section>
    )
}