import { FaRegHandScissors } from "react-icons/fa";
import { FaRegHandRock } from "react-icons/fa";
import { FaRegHandPaper } from "react-icons/fa";

interface Data {
  icon: React.ComponentType;
  type: "scissors" | "rock" | "paper";
}

export const buttons: Data[] = [
  {
    icon: FaRegHandScissors,
    type: "scissors",
  },
  {
    icon: FaRegHandRock,
    type: "rock",
  },
  {
    icon: FaRegHandPaper,
    type: "paper",
  },
];
