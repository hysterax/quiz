import React, { createContext, useContext, useState } from "react";

export type QuizItem = {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
};

type QuizContextType = {
  quizItems: QuizItem[];
  timerMinutes: number;
  setTimerMinutes: (minutes: number) => void;
  addQuizItem: (item: Omit<QuizItem, "id">) => void;
  editQuizItem: (id: string, item: Omit<QuizItem, "id">) => void;
  deleteQuizItem: (id: string) => void;
};

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export function QuizProvider({ children }: { children: React.ReactNode }) {
  const [timerMinutes, setTimerMinutes] = useState(1);

  const [quizItems, setQuizItems] = useState<QuizItem[]>([
    {
      id: "1",
      question: "What is 2 + 2?",
      options: ["3", "4", "5", "6"],
      correctAnswer: "4",
    },
    {
      id: "2",
      question: "What color is the sky?",
      options: ["Blue", "Green", "Red", "Yellow"],
      correctAnswer: "Blue",
    },
  ]);

  const addQuizItem = (item: Omit<QuizItem, "id">) => {
    setQuizItems((prev) => [
      ...prev,
      { id: Date.now().toString(), ...item },
    ]);
  };

  const editQuizItem = (id: string, item: Omit<QuizItem, "id">) => {
    setQuizItems((prev) =>
      prev.map((quiz) => (quiz.id === id ? { id, ...item } : quiz))
    );
  };

  const deleteQuizItem = (id: string) => {
    setQuizItems((prev) => prev.filter((quiz) => quiz.id !== id));
  };

  return (
    <QuizContext.Provider
      value={{
        quizItems,
        timerMinutes,
        setTimerMinutes,
        addQuizItem,
        editQuizItem,
        deleteQuizItem,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error("useQuiz must be used inside QuizProvider");
  }
  return context;
}