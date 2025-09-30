import styled from "styled-components";

export const BackButton = styled.button`
    position: absolute;
    top: 20px;
    left: 20px;

    background-color: ${(props) => props.theme.purple};
    color: #FFF;
    padding: 10px 20px;
    border-radius: 12px;
    border: none;
    cursor: pointer;
    font-size: 16px;
    font-weight: bold;
    box-shadow:  0px 4px 6px rgba(0,0,0,0.2);
    transition:  0.2ease;

    &:hover {
        background-color:  ${(props) => props.theme.secondDarkPurple};
        transform: scale3d(1.1, 1.1, 1);
    }
`
