export function consultar(livro){
        return new Promise((resolve) => {
            setTimeout(() => {
               resolve(livro.disponivel)
               console.log(livro.disponivel)
            }, 1000)

        })
    }