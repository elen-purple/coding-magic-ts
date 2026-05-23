import { useState } from "react";
import { Section } from "../../components/Section/Section";
import { Input } from "../../components/Input/Input";
import { Box, Text } from "./TimeSectionStyled";

const TimeSection = () => {
  const [number, setNumber] = useState<number | string>("");
  let days: number = 0;
  let hours: number = 0;
  let minutes: number = 0;
  let secs: number = 0;

  if (typeof number === "number") {
    days = Math.floor(number / 60 / 60 / 24);
    hours = Math.floor((number - days * 60 * 60 * 24) / 60 / 60);
    minutes = Math.floor((number - days * 60 * 60 * 24 - hours * 60 * 60) / 60);
    secs = number - days * 60 * 60 * 24 - hours * 60 * 60 - minutes * 60;
  }

  return (
    <Section text="Калькулятор часу">
      <Box>
        <Input
          placeholder="Введіть число"
          number={number}
          setNumber={setNumber}
          type="btn"
        />
        <div></div>
        {typeof number === "string" ? (
          <></>
        ) : (
          <Text>
            {days ? `${days} дн.` : ""} {hours.toString().padStart(2, "0")}:
            {minutes.toString().padStart(2, "0")}:
            {secs.toString().padStart(2, "0")}
          </Text>
        )}
      </Box>
    </Section>
  );
};
export default TimeSection;
