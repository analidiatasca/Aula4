import { Titulo } from "./components/Titulo";
import { Campo } from "./components/Campo";
import { Conteudo} from "./components/Conteudo";
import { Entrada } from "./components/Entrada";
import { useState } from "react";
import styled from "styled-components";

const ItemLista = styled.div `
    display: flex;
    aling-items: center;
    gap: 10px;
    margin-bottom: 10px;
    width: 100%;
`

export function Inicio(){

    const [lista, setLista ] = useState([])
    function Adicionar(evento) {
        const valor = evento.target.Conteudo.value
        setLista((prev) => [...prev, valor]);
        evento.preventDefault()
        

    }
    function Remover(itemRemover) {
        const novaLista = lista.filter((_, index) => index !== itemRemover)
        setLista(novaLista)
    }

    return (
    <>
        <Titulo nome="Lista de Tarefas" texto={`Vc tem ${lista.length} tarefas hoje` }/>
        <Campo id="1">
        <form onSubmit={Adicionar}>
            <Entrada></Entrada>
        </form>
        </Campo>
         <Campo id="2">
         { 
           lista.map(function(item, index) {
            return (
                <ItemLista key={item} >{}
                <div style={{flex: 1}} >
                    <Conteudo texto={item}/>
                </div>

            {}
            <button
            onClick={() => Remover(index)}
            style={{
                backgroundColor: 'white',
                color: 'black',
                border: 'none',
                padding:'10px',
                cursor: 'pointer',
                height: 'fit-content'

            }}
            > X </button>
            </ItemLista>
            ) 
           } )

        }

            
        </Campo>
    </>
)}      