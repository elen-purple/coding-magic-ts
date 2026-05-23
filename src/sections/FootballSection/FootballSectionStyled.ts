import styled from "styled-components";

export const Field = styled.div`
  width: 800px;
  height: 350px;
  position: relative;
  background-color: #4caf50;
  margin: 0 auto;
  border-radius: 20px;
  cursor: pointer;
`;

export const Ball = styled.img`
  width: 75px;
  height: 75px;
  position: absolute;
  top: 0;
  left: 0;
  border-radius: 50%;
  transition:
    left 0.3s ease,
    top 0.3s ease;
  pointer-events: none;
`;
