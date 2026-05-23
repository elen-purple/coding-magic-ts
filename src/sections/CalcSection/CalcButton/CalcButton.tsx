import { Button } from "./CalcButtonStyled";

interface CalcButtonProps {
  callback: () => void;
  icon: React.ComponentType;
  type: "button" | "submit";
}

export const CalcButton = ({ callback, icon: Icon, type }: CalcButtonProps) => {
  return (
    <Button type={type} onClick={callback}>
      <Icon />
    </Button>
  );
};
