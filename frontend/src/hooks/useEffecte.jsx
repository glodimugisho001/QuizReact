import { useEffect } from 'react'

export default function useEffecte({
  currentAnswer,
  quiz,
  answeredQuestions,
  setScore,
  setAnsweredQuestions,
}) {
  useEffect(() => {
    if (currentAnswer && quiz && !answeredQuestions.has(quiz.id)) {
      const isCorrect = currentAnswer === quiz.answer
      if (isCorrect) {
        setScore((prevScore) => prevScore + 1)
      }
      setAnsweredQuestions((prev) => new Set([...prev, quiz.id]))
    }
  }, [currentAnswer, quiz, answeredQuestions, setScore, setAnsweredQuestions])
}
