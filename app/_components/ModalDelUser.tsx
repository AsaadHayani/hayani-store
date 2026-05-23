import { ModalLayout } from "@/app/exports";

interface ModalDelUserProps {
  setIsOpen: (isOpen: boolean) => void;
  handleDelete: () => void;
}

const ModalDelUser = ({ setIsOpen, handleDelete }: ModalDelUserProps) => (
  <ModalLayout setOpen={setIsOpen}>
    <h3 className="text-2xl text-gradient">Do you want to delete the user?</h3>

    <button onClick={handleDelete} className="my-btn bg-red-600">
      Delete
    </button>
  </ModalLayout>
);

export default ModalDelUser;
