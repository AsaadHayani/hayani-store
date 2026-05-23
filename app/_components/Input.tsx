interface InputProps {
  type: string;
  placeholder: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}

const Input = ({
  type,
  placeholder,
  name,
  value,
  onChange,
  required = true,
}: InputProps) => (
  <input
    type={type}
    placeholder={placeholder}
    name={name}
    value={value}
    onChange={onChange}
    className="w-full border-gradient rounded-md px-4 py-2 outline-0"
    required={required}
  />
);

export default Input;
