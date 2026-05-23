interface InputUploadProps {
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const InputUpload = ({ onChange }: InputUploadProps) => (
  <input
    type="file"
    accept="image/*"
    onChange={onChange}
    className="w-full border-gradient rounded-lg px-4 py-2"
  />
);

export default InputUpload;
