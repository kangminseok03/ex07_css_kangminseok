import styled, {css} from "styled-components"
//const StyleButton = styled.button``;
//export default StyleButton;
export default styled.button`
    width : 300px; height : 50px;
    background-color : yellowgreen; color : white;
    border : none; border-radius : 5px;
    cursor : pointer;
    ${ props => css`
            ${props.width && `width : ${props.width};`}
            ${props.background && `
                background-color : rgba(${props.background[0]},
                                    ${props.background[1]});
        ` }
    `}
    /*
    ${ props => props.width && css`
        width : ${props.width};
    ` }
    ${ props => props.width && css`
            background-color : rgba(${props.background[0]},
                                    ${props.background[1]});
    ` }
    */
    &:hover {
        background-color : darkgreen;
        ${ props => props.width && css`
            background-color : rgba(${props.background[0]},
                                    ${props.background[1] + 0.4});
        ` }
    }
`;