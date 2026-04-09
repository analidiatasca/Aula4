import { useState } from "react";
import styled from "styled-components";


const ModeloConteudo = styled.div`
  background: ${({$estado }) => $estado ? "white" : "#eee"};
  margin-bottom: 16px;
  padding: 16px;
  text-align: center;
  text-decoration: ${({$estado }) => $estado ? "line-through" : "none"};
  cursor: pointer;
`




export function Conteudo({texto}){

    const [ feito, setfeito] = useState(false)

    function alternar() {
        setfeito((prev) => !prev); 
    }
 return( <ModeloConteudo onClick={alternar} $estado={feito}> 
    {texto} 
    </ModeloConteudo>)
}