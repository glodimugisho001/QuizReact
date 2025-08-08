import React, { useState, createContext } from "react";
import { quizData } from "../data/quizData";
import { useLocation } from "react-router-dom";


// eslint-disable-next-line react-refresh/only-export-components
export const Mycontext = createContext();

export default function Context({ children }) {
  const initialSection = { currentIndex: 0, answeredQuestions: new Set(), score: 0 };
  const [progress, setProgress] = useState({
    simple: { ...initialSection },
    difficult: { ...initialSection },
  });


  function increase(activeType) {
    setProgress((prev) => {
      const type = (activeType === 'simple' || activeType === 'difficult') ? activeType : quizType;
      const section = prev[type] ?? { ...initialSection };
      return {
        ...prev,
        [type]: { ...section, currentIndex: section.currentIndex + 1 },
      };
    });
  }

  function decrease(activeType) {
    setProgress((prev) => {
      const type = (activeType === 'simple' || activeType === 'difficult') ? activeType : quizType;
      const section = prev[type] ?? { ...initialSection };
      return {
        ...prev,
        [type]: { ...section, currentIndex: Math.max(0, section.currentIndex - 1) },
      };
    });
  }

  function setIndex(updater, activeType) {
    setProgress((prev) => {
      const type = (activeType === 'simple' || activeType === 'difficult') ? activeType : quizType;
      const section = prev[type] ?? { ...initialSection };
      const nextIndex = typeof updater === "function" ? updater(section.currentIndex) : updater;
      return { ...prev, [type]: { ...section, currentIndex: nextIndex } };
    });
  }

  function setScore(updater, activeType) {
    setProgress((prev) => {
      const type = (activeType === 'simple' || activeType === 'difficult') ? activeType : quizType;
      const section = prev[type] ?? { ...initialSection };
      const nextScore = typeof updater === "function" ? updater(section.score) : updater;
      return { ...prev, [type]: { ...section, score: nextScore } };
    });
  }

  function setAnsweredQuestions(updater, activeType) {
    setProgress((prev) => {
      const type = (activeType === 'simple' || activeType === 'difficult') ? activeType : quizType;
      const section = prev[type] ?? { ...initialSection };
      const nextSet = updater instanceof Set ? updater : updater(section.answeredQuestions);
      // Ensure we create a new Set instance to trigger updates
      const normalizedSet = new Set(Array.from(nextSet));
      return { ...prev, [type]: { ...section, answeredQuestions: normalizedSet } };
    });
  }

  const resetQuiz = (activeType) => {
    setProgress((prev) => {
      const type = (activeType === 'simple' || activeType === 'difficult') ? activeType : quizType;
      return { ...prev, [type]: { ...initialSection } };
    });
  };

    const Location = useLocation()
    const path = Location.pathname

    let quizType = path === "/" ? "simple" : path === "/difficult" ? 'difficult': 'simple'
    const currentQuizApp = quizData?.[quizType] ?? []
    const currentIndex = progress[quizType]?.currentIndex ?? 0
    const answeredQuestions = progress[quizType]?.answeredQuestions ?? new Set()
    const score = progress[quizType]?.score ?? 0
    const quizChoose = () => currentQuizApp?.[currentIndex]

  const indexScore = {
    currentIndex,
    setIndex,
    answeredQuestions,
    setAnsweredQuestions,
    score,
    setScore,
    increase,
    decrease,
    resetQuiz,
    quizChoose
  };

  return (
    <Mycontext.Provider value={indexScore}>
      {children}
    </Mycontext.Provider>)
}
