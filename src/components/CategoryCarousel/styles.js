import { Link } from "react-router-dom";
import styled from "styled-components";

export const Container = styled.div `
    .carousel-item{
        padding-right: 40px;
    }
    padding-left: 40px;

    .react-multiple-carousel__arrow--left{
        left: 15px;
        top: 10px;
    }
    .react-multiple-carousel__arrow--right{
        top: 10px;
    }

`

export const Title = styled.h2 `
    font-size: 30px;
    font-weight: 800;
    padding-bottom: 12px;
    color: #975897;
    margin-bottom: 40px ;
    margin-top: 20px;
    position: relative;
    text-align: center;

    &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: calc(50% - 28px);
        width: 56px;
        height: 4px;
        background-color: #975897;

    }
`

export const ContainerItems = styled.div`
    background: url(${props => props.imageUrl});
    background-position: center;
    background-size: cover;
    border-radius: 20px;
    
    display: flex;
    align-items: center;
    padding: 20px 10px;
    width: 100%;
    height: 220px;
`

export const CategoryButton = styled(Link) `
    color: #fff;
    background-color: rgba(0,0,0, 0.6);
    padding: 10px 20px;
    border-radius: 30px;
    font-size: 20px;
    font-weight: 500px;
    margin-top: 50px;
    text-decoration: none;

    &:hover{
        background-color:#975897;
    }
`