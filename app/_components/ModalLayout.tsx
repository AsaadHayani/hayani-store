import { BtnCancel } from "@/app/exports";

interface ModalLayoutProps {
  children: React.ReactNode;
  setOpen: (isOpen: boolean) => void;
}

const ModalLayout = ({ setOpen, children }: ModalLayoutProps) => (
  <div
    onClick={() => setOpen(false)}
    className="fixed inset-0 flex items-center justify-center bg-black/30 z-1300 animate-fade"
  >
    <div
      onClick={(e) => e.stopPropagation()}
      className="relative border-gradient overflow-y-auto overflow-x-hidden w-3/4 max-h-[80vh] bg-white dark:bg-slate-900 p-6 rounded-2xl space-y-5 text-center animate-scale"
    >
      <BtnCancel setOpen={setOpen} />

      {children}
    </div>
  </div>
);

export default ModalLayout;
