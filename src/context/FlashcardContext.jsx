import React, { createContext } from "react";

const FlashcardContext = createContext();

const FlashcardContextProvider = ({ children }) => {
  const [cards, setCards] = useState([]);

  const addCard = (card) => setCards((prev) => [...prev, card]);
  const removeCard = (id) => setCards((prev) => prev.filter((c) => c.id != id));

  return (
    <FlashcardContext.Provider value={{ cards, addCard, removeCard }}>
      {children}
    </FlashcardContext.Provider>
  );
};

export { FlashcardContext, FlashcardContextProvider };
