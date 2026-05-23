import { Text } from "./ResultTextStyles";

interface ResultTextProps {
  text: string;
  isGreen: boolean;
}

export const ResultText = ({ text, isGreen }: ResultTextProps) => {
  return <Text style={{ color: isGreen ? "#62c4da" : "#c93638" }}>{text}</Text>;
};
