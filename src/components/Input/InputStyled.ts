import styled from "styled-components";

export const Form = styled.div`
  position: relative;
  width: 320px;
`;

export const InputStyled = styled.input`
  width: 320px;
  height: 40px;
  border: 3px solid #ffde96;
  border-radius: 12px;
  padding: 0 12px;
  font-family: "Roboto Slab", serif;
  color: #2c2c2c;
  font-size: 16px;

  &:hover {
    border-color: #fa855a;
  }

  &:focus {
    border-color: #c93638;
  }

  &::placeholder {
    color: #939393;
  }
`;

export const Button = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 12px;
  line-height: 0;
  background-color: #ffde96;
  position: absolute;
  right: 0;
  top: 0;

  &:hover {
    background-color: #fa855a;
  }
`;

export const Error = styled.p`
  color: #c93638;
  position: absolute;
  bottom: -24px;
  left: 4px;
`;
