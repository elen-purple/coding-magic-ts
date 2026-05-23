import { useState } from "react";
import { Input } from "../../components/Input/Input";
import { Section } from "../../components/Section/Section";
import { Inputs, Text } from "./NumberSectionStyled";

const NumbersSection = () => {
  const [number1, setNumber1] = useState<number | string>("");
  const [number2, setNumber2] = useState<number | string>("");
  const [number3, setNumber3] = useState<number | string>("");

  const inputs = [number1, number2, number3];

  const validNumbers = inputs.filter((val) => Number(val)).map(Number);

  const maxNumber =
    validNumbers.length === 3 ? Math.max(...validNumbers) : null;

  return (
    <Section text="Введіть 3 числа">
      <Inputs>
        <Input
          placeholder="Введіть число"
          number={number1}
          setNumber={setNumber1}
          isNumber={true}
        />
        <Input
          placeholder="Введіть число"
          number={number2}
          setNumber={setNumber2}
          isNumber={true}
        />
        <Input
          placeholder="Введіть число"
          number={number3}
          setNumber={setNumber3}
          isNumber={true}
        />
      </Inputs>
      <Text>
        Найбільше число, яке ви ввели - {maxNumber !== null ? maxNumber : "_"}
      </Text>
    </Section>
  );
};

export default NumbersSection;
