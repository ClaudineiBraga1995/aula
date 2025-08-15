'use client'

import { useState } from "react"

export default function Button(){
    const [nome, setNome] = useState('claudinei')



    function handleChandeName(){
        setNome('Claudinei Braga de Oliveira')
    }
    return(
        <div>
            <button onClick={handleChandeName}>Alterar Nome</button>
            <h3>{nome}</h3>
        </div>
    )
}