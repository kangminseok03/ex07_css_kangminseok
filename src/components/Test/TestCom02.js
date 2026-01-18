import styled from 'styled-components';
const colorList = ["red", "skyblue"]
const StyleDiv01 = styled.div`
    background-color: aliceblue;
    font-size: 30px;
    color: yellowgreen;
    
`;
const StyleH1 = styled.h1`
    background-color: ${colorList[0]};
    color : ${colorList[1]};
`;
const Test02 = () => {
    return (<>
        <StyleDiv01>Test02</StyleDiv01>
        <StyleH1>Test02</StyleH1>
    </>)
}
export default Test02;