import { useState } from "react";
import { ResultText } from "../../components/ResultText/ResultText";
import { Section } from "../../components/Section/Section";
import { Input } from "../../components/Input/Input";
import { Box } from "./YearSectionStyled";

const YearSection = () => {
  const [number, setNumber] = useState<number | string>("");

  return (
    <Section text="Перевір в який рік ти народився">
      <Box>
        <Input
          placeholder="Введіть рік народження"
          number={number}
          setNumber={setNumber}
          type="btn"
        />
        {typeof number === "string" ? (
          <></>
        ) : (number % 4 === 0 && number % 100 !== 0) || number % 400 === 0 ? (
          <ResultText text="Ви народилися у високосний рік!" isGreen={true} />
        ) : (
          <ResultText
            text="Ви народилися не у високосний рік!"
            isGreen={false}
          />
        )}
      </Box>
    </Section>
  );
};

export default YearSection;
