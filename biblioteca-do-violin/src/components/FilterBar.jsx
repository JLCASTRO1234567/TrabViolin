

export default function FilterBar ({generos, generoBuscar ,setBuscaGenero }){

    return (
        <div className="flex items-center bg-gray-800 text-amber-50 mb-2.5 p-1.5">
            {generos.map((genero) => (
                <button key={genero}
                aria-pressed={genero === generoBuscar}
                className={`px-3 py-1 ${ generoBuscar === genero ? 'bg-gray-800' : 'hover:bg-gray-700 text-gray-500'}`}
                onClick={() => setBuscaGenero(genero)}
                >
                    {genero}</button>
            ))}
        </div>
    )   
}