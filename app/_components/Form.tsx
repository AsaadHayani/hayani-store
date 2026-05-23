import { FormEvent, ReactNode } from "react";

interface FormProps {
  children: ReactNode;
  handleSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

const Form = ({ children, handleSubmit }: FormProps) => (
  <form className="w-full space-y-4 rounded-2xl" onSubmit={handleSubmit}>
    {children}
  </form>
);

export default Form;
