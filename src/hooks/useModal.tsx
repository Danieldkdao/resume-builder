"use client"

import {
  createContext,
  useContext,
  useState,
  ReactNode,
  Dispatch,
  SetStateAction,
} from "react";

type ModalContextType = {
  showModal: boolean;
  setShowModal: Dispatch<SetStateAction<boolean>>;
  ifTwo: boolean;
  setIfTwo: Dispatch<SetStateAction<boolean>>;
};

const ModalContext = createContext<ModalContextType | null>(null);

export const ModalContextProvider = ({ children }: { children: ReactNode }) => {
  const [showModal, setShowModal] = useState(false);
  const [ifTwo, setIfTwo] = useState(false);

  const values: ModalContextType = {
    showModal,
    setShowModal,
    ifTwo,
    setIfTwo,
  };

  return (
    <ModalContext.Provider value={values}>{children}</ModalContext.Provider>
  );
};

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context)
    throw new Error(
      "Modal context must be used inside the modal context provider."
    );
  return context;
};
