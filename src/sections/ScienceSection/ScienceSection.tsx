import { useState } from "react";
import { Section } from "../../components/Section/Section";
import { ScienceButton } from "./ScienceButton/ScienceButton";
import { buttons, scientists } from "./ScienceData";
import { Buttons, Item, List, Text, Title } from "./ScienceSectionStyled";

export type buttonType =
  | "born19"
  | "sortAlpabet"
  | "sortAmountYears"
  | "theYoungest"
  | "einshteinYear"
  | "sSurnames"
  | "aNames"
  | "theOldestYoungest"
  | "theSameLetters";

const ScienceSection = () => {
  const [params, setParams] = useState<buttonType[]>([]);
  let filteredScientists = [...scientists];

  if (params.includes("born19")) {
    filteredScientists = filteredScientists.filter(
      ({ birth }) => birth > 1800 && birth <= 1900,
    );
  }
  if (params.includes("sortAlpabet")) {
    filteredScientists.sort((a, b) => a.name.localeCompare(b.name));
  }
  if (params.includes("sortAmountYears")) {
    filteredScientists.sort((a, b) => a.death - a.birth - (b.death - b.birth));
  }
  if (params.includes("einshteinYear")) {
    filteredScientists = filteredScientists.filter(({ id }) => id === 1);
  }
  if (params.includes("sSurnames")) {
    filteredScientists = filteredScientists.filter(
      ({ name }) => name.split(" ")[1].split("")[0] === "C",
    );
  }
  if (params.includes("aNames")) {
    filteredScientists = filteredScientists.filter(
      ({ name }) => name.split(" ")[0].split("")[0] !== "A",
    );
  }
  if (params.includes("theSameLetters")) {
    filteredScientists = filteredScientists.filter(
      ({ name }) =>
        name.split(" ")[0].split("")[0] === name.split(" ")[1].split("")[0],
    );
  }
  if (params.includes("theOldestYoungest")) {
    if (filteredScientists.length > 0) {
      filteredScientists = [
        filteredScientists.reduce((youngest, scientist) =>
          scientist.death - scientist.birth < youngest.death - youngest.birth
            ? scientist
            : youngest,
        ),
        filteredScientists.reduce((eldest, scientist) =>
          scientist.death - scientist.birth > eldest.death - eldest.birth
            ? scientist
            : eldest,
        ),
      ];
    }
  }
  if (params.includes("theYoungest")) {
    if (filteredScientists.length > 0) {
      filteredScientists = [
        filteredScientists.reduce((youngest, scientist) =>
          scientist.birth > youngest.birth ? scientist : youngest,
        ),
      ];
    }
  }

  return (
    <Section text="Обери вченого/их">
      <List>
        {filteredScientists.length > 0 ? (
          filteredScientists.map(
            ({
              id,
              name,
              birth,
              death,
            }: {
              id: number;
              name: string;
              birth: number;
              death: number;
            }) => (
              <Item key={id}>
                <Title>{name}</Title>
                <Text>
                  {birth}-{death}
                </Text>
              </Item>
            ),
          )
        ) : (
          <></>
        )}
      </List>
      <Buttons>
        {buttons.map(({ text, action }) => (
          <ScienceButton
            key={action}
            action={action}
            params={params}
            setParams={setParams}
            text={text}
          />
        ))}
      </Buttons>
    </Section>
  );
};
export default ScienceSection;
