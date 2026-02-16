import type { FC, ReactNode } from "react";
// import { IoMdCloseCircle } from "react-icons/io";
import { IoCloseSharp } from "react-icons/io5";
// import { Button } from "./ui/button";

const Modal: FC<{
  children: ReactNode;
  closeModal: () => void;
}> = ({ children, closeModal }) => {
  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur  z-50 flex items-center justify-center">
      <div className="bg-white w-[40%] h-auto relative p-4 rounded-sm">
        {children}

        <button
          className="absolute top-4 right-4 bg-black p-1 rounded-full cursor-pointer hover:bg-gray-800 hover:scale-105 transition-all duration-200"
          onClick={() => closeModal()}
        >
          <IoCloseSharp className="text-white" size={18} />
        </button>
      </div>
    </div>
  );
};

export default Modal;
