import { type ReactNode } from "react";
import {
  BigTitle,
  Container,
  Line,
  SectionStyled,
  Title,
} from "./SectionStyled";

interface SectionProps {
  text: string;
  isBig?: boolean;
  children: ReactNode;
}

export const Section = ({ text, isBig = false, children }: SectionProps) => {
  return (
    <SectionStyled>
      <Container>
        {isBig ? <></> : <Line></Line>}
        {isBig ? <BigTitle>{text}</BigTitle> : <Title>{text}</Title>}
        {children}
      </Container>
    </SectionStyled>
  );
};
