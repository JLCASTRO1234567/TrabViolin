

export default function FilterBar ({genero, buscaGenero, setBuscaGenero }){

    return (
        <div className="flex items-center mb-2.5">
            <input type="text" 
            placeholder="pesquise um gênero..." 
            value={buscaGenero} 
            className="rounded-lg border border-gray-600 bg-white"
            setBuscaGenero/>
        </div>
    )   
}