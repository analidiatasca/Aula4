import styled from "styled-components";

const ModeloTitulo = styled.div`
    background: linear-gradient(45deg, #359bcb, #9cd3ec);
    color: white;
    padding: 32px; 
`

const TituloNome = styled.div`
    font-size: 2rem;
    margin-top: 96px;
`
const TituloData = styled.div`
    color: white;
`
const DataHoje = new Date()

const dataFormato = {
    weekday: "long",
    day: "numeric",
    month: "long"
}

const contador = styled.div`
    color: white;
`

const DataFinal = DataHoje
    .toLocaleDateString("pt-br", dataFormato)


export function Titulo({nome,texto}) {
    return <ModeloTitulo>
        <TituloNome>{nome}</TituloNome>
        <TituloData>{DataFinal}</TituloData>
        <contador>{texto}</contador>
    </ModeloTitulo>
}