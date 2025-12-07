"use client";

import type { Resume } from "@/lib/types";
import {
  createContext,
  useContext,
  useState,
  ReactNode,
  Dispatch,
  SetStateAction,
} from "react";

type ResumeContextType = {
  resumeData: Resume | null;
  setResumeData: Dispatch<SetStateAction<Resume | null>>;
};

const ResumeContext = createContext<ResumeContextType | null>(null);

export const ResumeContextProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [resumeData, setResumeData] = useState<Resume | null>(null);
  const values = {
    resumeData,
    setResumeData,
  };

  return (
    <ResumeContext.Provider value={values}>{children}</ResumeContext.Provider>
  );
};

export const useResume = () => {
  const context = useContext(ResumeContext);
  if (!context)
    throw new Error(
      "Resume context must be used inside the resume context provider."
    );
  return context;
};
