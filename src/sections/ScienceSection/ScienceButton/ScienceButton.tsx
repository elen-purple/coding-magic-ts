import { useState } from "react";
import type { buttonType } from "../ScienceSection";
import { Button } from "./ScienceButtonStyled";

interface ScienceButtonProps {
  text: string;
  action: buttonType;
  params: buttonType[];
  setParams: React.Dispatch<React.SetStateAction<buttonType[]>>;
}

export const ScienceButton = ({
  text,
  action,
  params,
  setParams,
}: ScienceButtonProps) => {
  const [isChecked, setIsChecked] = useState<boolean>(false);

  const handleClick = () => {
    setIsChecked((prevValue) => !prevValue);
    if (params.includes(action)) {
      setParams(params.filter((p) => p !== action));
    } else {
      setParams([...params, action]);
    }
  };

  return (
    <Button
      style={{ backgroundColor: isChecked ? "#ffde96" : "#fa855a" }}
      onClick={handleClick}
      type="button"
    >
      {text}
    </Button>
  );
};
