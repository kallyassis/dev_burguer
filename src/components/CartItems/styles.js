import styled from "styled-components";

export const ProductImage = styled.img`
    width: 80px;
    height: auto;
    border-radius: 16px;
`;

export const ButtonGrup = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;

    button {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 30px;
        width: 30px;
        color: #FFF;
        border-radius: 4px;
        background-color: #975a8c;
        transition: all 0.4s;
        &:hover{
            background-color:  ${(props) => props.theme.secondDarkPurple};
        }
        }
`;

export const EmptyCart = styled.p`
    font-size: 20px;
    text-align: center;
    font-weight: bold;
`;

export const TotalPrice = styled.p`
    font-weight: bold;
`

export const TrashImage = styled.img`
    height: 20px; 
    width: 20px;
    cursor: pointer;
`


