import { lazy } from "react";
import { GlobalStyle } from "./components/GlobalStyles/GlobalStyles";

const HeroSection = lazy(() => import("./sections/HeroSection/HeroSection"));
const YearSection = lazy(() => import("./sections/YearSection/YearSection"));
const GuessSection = lazy(() => import("./sections/GuessSection/GuessSection"));
const BattleSection = lazy(() => import("./sections/BattleSection/BattleSection"));
const CalcSection = lazy(() => import("./sections/CalcSection/CalcSection"));
const TimeSection = lazy(() => import("./sections/TimeSection/TimeSection"));
const NumbersSection = lazy(() => import("./sections/NumbersSection/NumberSection"));
const FootballSection = lazy(() => import("./sections/FootballSection/FootballSection"));
const TeamSection = lazy(() => import("./sections/TeamSection/TeamSection"));
const ScienceSection = lazy(() => import("./sections/ScienceSection/ScienceSection"));

function App() {
  return (
    <>
      <GlobalStyle />
      <HeroSection />
      <YearSection />
      <GuessSection />
      <BattleSection />
      <CalcSection />
      <TimeSection />
      <NumbersSection />
      <FootballSection />
      <TeamSection />
      <ScienceSection />
    </>
  );
}

export default App;
