

export default function LoanPanel ({emprestimosFeitos, devolucao}){
    
    return (
        <section className=" bg-gray-200 rounded">
            <div className="text-xl font-semibold">
                <h1>Emprestimos ativos</h1>
            </div>
                {
                    emprestimosFeitos.length === 0 ? 
                    <span className="text-sm/7">Nenhum emprestimo realizado.</span> :
                    <ul className="gap-2.5 text-sm/7">
                        {emprestimosFeitos.map((livro) => (
                        <li key={livro.id}
                            className="flex flex-row gap-2">
                            <span>{livro.titulo}</span>
                            <button
                            onClick={() => devolucao(livro.id)}
                            className=""
                            >devolver</button>
                        </li>
                    ))}
                    </ul>
                }
  
        </section>
    )
}