interface LabelProps {
  text: string;
  htmlFor: string;
}

const Label = ({ text, htmlFor }: LabelProps) => (
  <label className="block mb-1" htmlFor={htmlFor}>
    {text}
  </label>
);

export default Label;
