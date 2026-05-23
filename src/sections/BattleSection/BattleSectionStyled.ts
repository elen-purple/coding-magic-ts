import styled from "styled-components";

export const Buttons = styled.div`
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-bottom: 20px;
`;

export const Texts = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 20px;

  & > p {
    text-align: center;
  }
`;

export const Results = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  & > p {
    text-align: center;
  }
`;

export const Span = styled.span`
  color: #62c4da;
`;
