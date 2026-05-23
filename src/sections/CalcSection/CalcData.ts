import { FaPlus } from "react-icons/fa";
import { FaMinus } from "react-icons/fa";
import { FaTimes } from "react-icons/fa";
import { FaDivide } from "react-icons/fa";

interface Data {
  icon: React.ComponentType;
  type: "plus" | "minus" | "times" | "divide";
}

export const buttons: Data[] = [
  { icon: FaPlus, type: "plus" },
  { icon: FaMinus, type: "minus" },
  { icon: FaTimes, type: "times" },
  { icon: FaDivide, type: "divide" },
];
