import { Trash2 } from "lucide-react";

const BtnRemove = ({ handleClick }: { handleClick: () => void }) => (
  <button
    onClick={handleClick}
    style={{ borderRadius: 50, padding: 10 }}
    className="bg-red-600 text-white"
  >
    <Trash2 />
  </button>
);

export default BtnRemove;
