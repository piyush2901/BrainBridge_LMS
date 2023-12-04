import {createContext, useContext, useState} from "react";

const ModalContext = createContext();

function ModalProvider({children}) {
  const [docOpen, setdocOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(null);

  return (
    <ModalContext.Provider value={{docOpen, setdocOpen, subOpen, setSubOpen}}>
      {children}
    </ModalContext.Provider>
  );
}

function useModal() {
  const context = useContext(ModalContext);
  return context;
}

export {ModalProvider, useModal};
