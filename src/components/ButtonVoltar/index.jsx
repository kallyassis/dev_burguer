import { useNavigate } from "react-router-dom";
import { BackButton } from "./styles";


export function ButtonVoltar() {
    const navigate = useNavigate();

    return (
        <BackButton onClick={ () => navigate(-1)} >
            Voltar
        </BackButton>
    )
}