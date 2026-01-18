import styled from "styled-components";

export const ProductTitle = styled.h2`
    text-align: center;
    color: chocolate;
`;
export const ProductList = styled.div`
    display: flex;
    flex-wrap: wrap;
`;
export const ProductListBox = styled.div`
    width : 252.5px;
    border: 1px solid #ccc;
    border-radius: 5px; 
    box-shadow: 0 0 5px rgb(0, 0, 0, 0.1);
    margin-right : 30px;
    margin-top : 20px;
    &:nth-child(4n){margin-right :0;}
`;
export const ProductImg = styled.img`
    width : 100%;
`;
export const ProductName = styled.h3`
    font-size: 20px; text-align: center;
    width: 50%; margin: auto;
    padding: 10px 0; border-radius: 1px solid gray;
    border: 1px solid black; border-top: 1px; border-left: 1px; border-right: 1px;
`;
export const ProductContext = styled.p`
    font-size: 15px; margin-left: 40px;
    margin-right: 40px;
`;
export const ProductPrice = styled.p`
    font-size: 15px; margin-right: 15px;
    color: lightblue;
    text-align: right;
`;