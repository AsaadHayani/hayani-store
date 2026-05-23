import { ModalLayout } from "@/app/exports";

interface ModalProps {
  setIsOpen: (isOpen: boolean) => void;
  handleDelete: () => void;
}

const ModalDelAll = ({ setIsOpen, handleDelete }: ModalProps) => (
  <ModalLayout setOpen={setIsOpen}>
    <h3 className="text-2xl text-gradient">
      Do you want to delete these the records?
    </h3>

    <button onClick={handleDelete} className="text-white bg-red-600">
      Delete
    </button>
  </ModalLayout>
);

export default ModalDelAll;
