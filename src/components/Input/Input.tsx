import { useState } from "react";
import { Button, Error, Form, InputStyled } from "./InputStyled";
import { FaSearch } from "react-icons/fa";

interface InputProps {
  placeholder: string;
  number: number | string;
  setNumber: React.Dispatch<React.SetStateAction<number | string>>;
  isNumber?: boolean;
  type?: "btn";
}

export const Input = ({
  placeholder,
  number,
  setNumber,
  isNumber,
  type,
}: InputProps) => {
  const [input, setInput] = useState<string>(number + "");
  const [isNumberBtn, setIsNumberBtn] = useState<boolean>(true);

  const handleInput = (e: React.InputEvent<HTMLInputElement>) => {
    setNumber(e.currentTarget.value);
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (input !== "" && !isNaN(Number(input))) {
      setIsNumberBtn(true);
      setNumber(Number(input));
    } else {
      setIsNumberBtn(false);
    }
  };

  return (
    <>
      {type === "btn" ? (
        <form onSubmit={handleSubmit}>
          <Form>
            <div>
              <label>
                <InputStyled
                  type="text"
                  value={input}
                  onChange={(e) => {
                    setInput(e.currentTarget.value);
                  }}
                  name="text"
                  placeholder={placeholder}
                />
              </label>
              {!isNumberBtn ? <Error>Please enter a number</Error> : <></>}
            </div>
            <Button type="submit">
              <FaSearch fill="#2c2c2c" />
            </Button>
          </Form>
        </form>
      ) : (
        <Form>
          <label>
            <InputStyled
              type="text"
              value={number}
              onInput={handleInput}
              name="text"
              placeholder={placeholder}
            />
          </label>
          {!isNumber ? <Error>Please enter a number</Error> : <></>}
        </Form>
      )}
    </>
  );
};
