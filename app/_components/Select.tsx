import { ReactNode } from "react";

interface SelectProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  required?: boolean;
  children: ReactNode;
}

const Select = ({
  value,
  onChange,
  required = true,
  children,
}: SelectProps) => (
  <select
    className="w-full border-gradient rounded-lg px-4 py-2 outline-0"
    value={value}
    name="category"
    onChange={onChange}
    required={required}
  >
    {children}
  </select>
);

export default Select;
