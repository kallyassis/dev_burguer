import styled from "styled-components";
import { Link as ReactLink } from "react-router";

import BackgroundLogin from "../../assets/bg-login.svg";
import Backgound from '../../assets/background.svg';


export const Container = styled.div `
    display: flex;
    height: 100vh;
    width: 100vw;
`
export const LeftContainer = styled.div `
    background: url( '${BackgroundLogin}');
    background-size: cover;
    background-position: center;

    height: 100%;
    width: 100%;
    max-width: 50%;

    display: flex;
    align-items: center;
    justify-content: center;

    img{
        width: 80%;
    }
`
export const RigthContainer = styled.div `
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;

    height: 100%;
    width: 100%;
    max-width: 50%;

    background: url( '${Backgound}');
    background-color: #1e1e1e;

    p{
        color: #fff;
        font-size: 18px;
        font-weight: bold;
        a{
            text-decoration: none;
            color: #fff;
        }
    }
`
export const Title = styled.h2 `
    font-family: "Road Rage", sans-serif;
    font-size: 40px;
    font-weight: 400;
    color: #fff;

    span{
        color: ${(props) => props.theme.purple};
        font-family: "Road Rage", sans-serif;
    }
`
export const Form = styled.form `
    display:flex;
    flex-direction: column;
    gap: 20px;
    padding: 20px;
    width: 100%;
    max-width: 400px;
`
export const InputContainer = styled.div `
    display: flex;
    flex-direction: column;
    gap: 5px;
    width: 100%;

    input{
        width: 100%;
        border: none;
        height: 52px;
        border-radius: 5px;
        padding: 0 16px;
    }

    label{
        font-size: 18px;
        font-weight: 600px;
        color: #fff;
    }
`

export const Link = styled(ReactLink) `
    text-decoration: none;
    color: #fff;
`

