import { useState } from "react"
import ActivityPanel from "./ActivityPanel"

export default function Footer (){
    const [painel, setPainel] = useState(false)

    return (
        <footer className="flex items-center justify-between p-4 bg-gray-900 text-gray-300">
            <h1 className="text-2xl font-mono">Projeto IFMS</h1>
            <ActivityPanel></ActivityPanel>
        </footer>
    )
}