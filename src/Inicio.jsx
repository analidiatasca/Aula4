import { Titulo } from "./components/Titulo";
import { Campo } from "./components/Campo";
import { Conteudo} from "./components/Conteudo";
import { Entrada } from "./components/Entrada";
import { useState } from "react";

export function Inicio(){

    const [lista, setLista ] = useState([])
    function Adicionar(evento) {
        const valor = evento.target.Conteudo.value
        setLista((prev) => [...prev, valor]);
        evento.preventDefault()

    }

    return (
    <>
        <Titulo nome="Lista de Tarefas" />
        <Campo id="1">
        <form onSubmit={Adicionar}>
            <Entrada></Entrada>
        </form>
        </Campo>
         <Campo id="2">
         { 
           lista.map(function(item) {
            return (
                <Conteudo key={item} texto={item}/>
            ) 
           } )

        }

            
        </Campo>
    </>
)}      