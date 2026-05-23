import styled from "styled-components";

export const List = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin: 0 auto;
  width: 860px;
  height: 340px;
  align-items: center;
  justify-content: center;
`;

export const Item = styled.li`
  width: 200px;
  height: 100px;
  background-color: #ffde96;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 8px;
`;

export const Title = styled.h3`
  color: #2c2c2c;
`;

export const Text = styled.p`
  color: #2c2c2c;
`;

export const Buttons = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 32px;
  align-items: center;
`;
