import { useEffect, useState } from "react";
import { Section } from "../../components/Section/Section";
import { ResultText } from "../../components/ResultText/ResultText";
import { Input } from "../../components/Input/Input";
import { Box } from "./GuessSectionStyled";

const GuessSection = () => {
  const [number, setNumber] = useState<number | string>("");
  let randNum: number = Math.round(Math.random() * (20 - 1) + 1);

  useEffect(() => {
    randNum = Math.round(Math.random() * (20 - 1) + 1);
  }, [number]);

  return (
    <Section text="Вгадай число, яке загадав комп’ютер (1-20)">
      <Box>
        <Input
          placeholder="Введіть число"
          number={number}
          setNumber={setNumber}
          type="btn"
        />
        {typeof number === "string" ? (
          <></>
        ) : randNum === number ? (
          <ResultText
            text={`Вітаю, ви вгадали число! ${randNum}`}
            isGreen={true}
          />
        ) : (
          <ResultText
            text={`Ви програли, комп’ютер загадав - ${randNum}`}
            isGreen={false}
          />
        )}
      </Box>
    </Section>
  );
};

export default GuessSection;
