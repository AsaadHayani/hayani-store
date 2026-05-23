"use client";
import { Trash2 } from "lucide-react";
import { useState } from "react";
import { ModalDelAll } from "@/app/exports";

interface TitleProps {
  title: string;
  text: string;
  handleDelete: () => void;
  disabled?: boolean;
}

const Title = ({ title, disabled, text, handleDelete }: TitleProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <div className="flex justify-center items-center gap-4 flex-wrap mb-4">
      <h2 className="border-gradient px-4 py-2 rounded-md">{title}</h2>
      <button
        disabled={disabled}
        onClick={() => setIsOpen(true)}
        className="flex gap-2 items-center text-white bg-red-600"
      >
        {text} <Trash2 size={20} />
      </button>

      {isOpen && (
        <ModalDelAll
          setIsOpen={setIsOpen}
          handleDelete={() => {
            handleDelete();
            setIsOpen(false);
          }}
        />
      )}
    </div>
  );
};

export default Title;
