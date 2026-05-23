import { Section } from "../../components/Section/Section";
import { Ball, Field } from "./FootballSectionStyled";

const FootballSection = () => {
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    let x = e.clientX - e.currentTarget.getBoundingClientRect().left - 37.5;
    let y = e.clientY - e.currentTarget.getBoundingClientRect().top - 37.5;
    if (x < 0) {
      x = 0;
    } else if (x > 725) {
      x = 725;
    }
    if (y > 275) {
      y = 275;
    } else if (y < 0) {
      y = 0;
    }
    const ball = e.currentTarget.querySelector<HTMLImageElement>("img");
    if (!ball) return;
    ball.style.left = `${x}px`;
    ball.style.top = `${y}px`;
  };

  return (
    <Section text="Футбол">
      <Field onClick={handleClick}>
        <Ball
          src="https://fons.grizly.club/uploads/posts/2025-06/25/17508268362811.jpg"
          alt="Football"
        />
      </Field>
    </Section>
  );
};

export default FootballSection;
