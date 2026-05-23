import { X } from "lucide-react";

const BtnCancel = ({ setOpen }: { setOpen: (isOpen: boolean) => void }) => (
  <button
    onClick={() => setOpen(false)}
    style={{ borderRadius: 50, padding: 5 }}
    className="absolute top-0 left-0 text-white cursor-pointer border-2 bg-red-600"
  >
    <X size={18} />
  </button>
);

export default BtnCancel;
