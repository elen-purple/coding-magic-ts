import { Button } from "./BattleButtonStyled";

interface BattleButtonProps {
  callback: () => void;
  icon: React.ComponentType;
}

export const BattleButton = ({ callback, icon: Icon }: BattleButtonProps) => {
  return (
    <Button type="button" onClick={callback}>
      <Icon fill="#2c2c2c" size={25} />
    </Button>
  );
};
