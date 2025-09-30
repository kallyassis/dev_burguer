import styled from "styled-components";


export const Container = styled.div`
    background-color: #ffffff;
    border-radius: 20px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    margin-bottom: 20px;

    *{
        color: #484848;
        font-weight: 500;
    }

    .container-top {
        display: grid;
        grid-gap: 10px 30%;
        grid-template-areas: 
        'title title' 
        'items items-price' 
        'delivery-taxa delivery-taxa-price';

        .title{
            grid-area: title;
            font-size: 20px;
            font-weight: 700;
            margin-bottom: 20px;
            background-color: #484848;
            color: #fff;
            padding: 15px;
            border-top-right-radius: 20px;
            border-top-left-radius: 20px;
        }

        .items{
            grid-area: items;
            padding-left: 20px;
        }

        .items-price{
            grid-area: items-price;
            padding-right: 20px;
        }

        .delivery-taxa{
            grid-area: delivery-taxa;
            padding-left: 20px;
        }

        .delivery-taxa-price{
            grid-area: delivery-taxa-price;
            padding-right: 20px;
        }

    }

    .container-bottom {
            display: flex;
            justify-content: space-between;
            font-size: 20px;
            font-weight: 700;
            margin-top: 24px;
            padding: 20px;

           * {
                font-weight: 700;
            }
        }
`