import { Section } from "../../components/Section/Section";
import { BattleButton } from "./BattleButton/BattleButton";
import { ResultText } from "../../components/ResultText/ResultText";
import { useEffect, useState } from "react";
import { buttons } from "./battleData";
import { Buttons, Results, Span, Texts } from "./BattleSectionStyled";

const BattleSection = () => {
  const [userChoice, setUserChoice] = useState<
    "default" | "scissors" | "rock" | "paper"
  >("default");
  const [computerChoice, setComputerChoice] = useState<
    "Варіант комп’ютера" | "scissors" | "rock" | "paper"
  >("Варіант комп’ютера");

  const [text, setText] = useState<
    "" | "Ви виграли раунд!" | "Комп’ютер виграв раунд!" | "Нічия!"
  >("");
  const [userScore, setUserScore] = useState<number>(0);
  const [computerScore, setComputerScore] = useState<number>(0);

  const handleClick = (choice: "scissors" | "rock" | "paper") => {
    setUserChoice(choice);
    const randInt: number = Math.floor(Math.random() * (4 - 1) + 1);
    setComputerChoice(
      randInt === 1
        ? "scissors"
        : randInt === 2
          ? "rock"
          : randInt === 3
            ? "paper"
            : "scissors",
    );
  };

  useEffect(() => {
    if (userChoice === "default" || computerChoice === "Варіант комп’ютера") {
      return;
    }

    if (
      (userChoice === "rock" && computerChoice === "scissors") ||
      (userChoice === "paper" && computerChoice === "rock") ||
      (userChoice === "scissors" && computerChoice === "paper")
    ) {
      setText("Ви виграли раунд!");
      setUserScore((prevScore) => prevScore + 1);
    } else if (
      (computerChoice === "rock" && userChoice === "scissors") ||
      (computerChoice === "paper" && userChoice === "rock") ||
      (computerChoice === "scissors" && userChoice === "paper")
    ) {
      setText("Комп’ютер виграв раунд!");
      setComputerScore((prevScore) => prevScore + 1);
    } else {
      setText("Нічия!");
    }
  }, [userChoice, computerChoice]);

  return (
    <Section text="Камінь - ножиці - папір">
      <Buttons>
        {buttons.map(
          ({
            icon,
            type,
          }: {
            icon: React.ComponentType;
            type: "scissors" | "rock" | "paper";
          }) => (
            <BattleButton
              key={type}
              callback={() => {
                handleClick(type);
              }}
              icon={icon}
            />
          ),
        )}
      </Buttons>
      <Texts>
        {text ? (
          <ResultText text={text} isGreen={true} />
        ) : (
          <ResultText text={"Результат"} isGreen={true} />
        )}
        <p>{computerChoice}</p>
      </Texts>
      <Results>
        <p>Рахунок:</p>
        <p>
          Комп’ютер - <Span>{computerScore}</Span>
        </p>
        <p>
          Ви - <Span>{userScore}</Span>
        </p>
      </Results>
    </Section>
  );
};

export default BattleSection;
