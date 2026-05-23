import { useState } from "react";
import { Input } from "../../components/Input/Input";
import { Section } from "../../components/Section/Section";
import { CalcButton } from "./CalcButton/CalcButton";
import { FaEquals } from "react-icons/fa";
import { buttons } from "./CalcData";
import { Buttons, Form, Text } from "./CalcSectionStyled";

const CalcSection = () => {
  const [number1, setNumber1] = useState<number | string>("");
  const [isNumber1, setIsNumber1] = useState<boolean>(true);

  const [number2, setNumber2] = useState<number | string>("");
  const [isNumber2, setIsNumber2] = useState<boolean>(true);

  type actions = "plus" | "minus" | "times" | "divide";

  const [action, setAction] = useState<actions>("plus");

  const [result, setResult] = useState<
    "Результат" | number | "На нуль не можна ділити"
  >("Результат");

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!Number(number1) && Number(number1) !== 0) {
      setIsNumber1(false);
    } else {
      setIsNumber1(true);
    }
    if (!Number(number2) && Number(number2) !== 0) {
      setIsNumber2(false);
    } else {
      setIsNumber2(true);
    }
    if (
      Number(number1) ||
      (Number(number1) === 0 && Number(number2)) ||
      Number(number2) === 0
    ) {
      if (action === "plus") {
        setResult(Number(number1) + Number(number2));
      } else if (action === "minus") {
        setResult(Number(number1) - Number(number2));
      } else if (action === "times") {
        setResult(Number(number1) * Number(number2));
      } else if (action === "divide") {
        if (Number(number2) === 0) {
          setResult("На нуль не можна ділити");
        } else {
          setResult(Number(number1) / Number(number2));
        }
      }
    }
  };

  const handleClick = (type: actions) => {
    setAction(type);
  };

  return (
    <Section text="Калькулятор">
      <Form onSubmit={handleSubmit}>
        <Input
          placeholder="Введіть число"
          number={number1}
          setNumber={setNumber1}
          isNumber={isNumber1}
        />
        <Buttons>
          {buttons.map(
            ({ icon, type }: { icon: React.ComponentType; type: actions }) => (
              <CalcButton
                key={type}
                type="button"
                callback={() => {
                  handleClick(type);
                }}
                icon={icon}
              />
            ),
          )}
        </Buttons>
        <Input
          placeholder="Введіть число"
          number={number2}
          setNumber={setNumber2}
          isNumber={isNumber2}
        />
        <CalcButton type="submit" callback={() => {}} icon={FaEquals} />
        <Text>{result}</Text>
      </Form>
    </Section>
  );
};

export default CalcSection;
