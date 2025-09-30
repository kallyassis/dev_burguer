import styled from "styled-components";

export const Container = styled.div `
    .carousel-item{
        padding-right: 40px;
    }
    
    overflow-x: hidden;

    padding-left: 40px;
    padding-bottom: 50px;

    .react-multi-carousel-list{
        overflow: visible;
    }

    .react-multiple-carousel__arrow--left {
        left: 15px;
        top: 10px;
    }

    .react-multiple-carousel__arrow--right {
        top: 10px;
    }
`

export const Title = styled.h2 `
    font-size: 30px;
    font-weight: 800;
    padding-bottom: 12px;
    color:  ${(props) => props.theme.gren};
    margin: 70px 0;
    position: relative;
    text-align: center;

    &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: calc(50% - 28px);
        width: 56px;
        height: 4px;
        background-color:  ${(props) => props.theme.gren};
    }
`

