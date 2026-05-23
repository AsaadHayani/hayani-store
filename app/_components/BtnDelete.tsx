import { Trash2 } from "lucide-react";

const BtnDelete = ({ handleClick }: { handleClick: () => void }) => (
  <button
    onClick={handleClick}
    style={{ color: "red" }}
    className="absolute -top-2 -right-4"
  >
    <Trash2 />
  </button>
);

export default BtnDelete;
