"use client";

import { useModal } from "@/hooks/useModal";
import type { ReactNode } from "react";

const Modal = ({ children }: { children: ReactNode }) => {
  const { showModal, setShowModal } = useModal();
  return (
    <div
      onClick={() => setShowModal(false)}
      className={`fixed z-100 inset-0 bg-black/50 backdrop-blur flex items-center justify-center ${
        showModal ? "opacity-100" : "opacity-0 pointer-events-none"
      } transition`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-md p-6 w-full max-w-96"
      >
        {children}
      </div>
    </div>
  );
};

export default Modal;
