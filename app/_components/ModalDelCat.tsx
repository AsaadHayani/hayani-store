import { ModalLayout } from "@/app/exports";

interface ModalDelAllProps {
  name: string;
  setIsOpen: (isOpen: boolean) => void;
  handleDelete: () => void;
}

const ModalDelCat = ({ name, setIsOpen, handleDelete }: ModalDelAllProps) => (
  <ModalLayout setOpen={setIsOpen}>
    <h3 className="text-2xl text-gradient">
      Do you want to delete the "{name}"?
    </h3>

    <button onClick={handleDelete} className="text-white my-btn bg-red-600">
      Delete
    </button>
  </ModalLayout>
);

export default ModalDelCat;
