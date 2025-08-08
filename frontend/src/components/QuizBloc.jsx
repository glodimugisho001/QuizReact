import React,{useContext} from 'react'
import { quizData } from "../data/quizData";
import { Mycontext } from "./Context";
import useReduce from "../hooks/useReduce";
import { useLocation } from "react-router-dom";
import useEffecte from "../hooks/useEffecte";

export default function QuizBloc() {
    const {
        currentIndex,
        answeredQuestions,
        setAnsweredQuestions,
        score,
        setScore,
        increase,
        decrease,
        resetQuiz,
        quizChoose
    } = useContext(Mycontext);

    const Location = useLocation()
    const path = Location.pathname

    let quizType = path === "/" ? "simple" : path === "/difficult" ? 'difficult': null
    const currentQuizApp = quizData?.[quizType] ?? []
    const quiz = quizChoose()

    const {state, dispatch } = useReduce();

    const currentAnswer = state[quiz?.id];

    useEffecte({
      currentAnswer,
      quiz,
      answeredQuestions,
      setScore,
      setAnsweredQuestions,
    })
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl shadow-xl overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-5 md:p-6 border-b border-white/10 bg-gradient-to-br from-white/5 to-transparent">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-white text-sm font-semibold">
            {score}
          </span>
          <span className="text-sm text-slate-300">Score</span>
          <span className="ml-auto text-xs text-slate-400">/{currentQuizApp.length}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-300">Question</span>
          <span className="inline-flex items-center justify-center px-2 py-1 rounded-md bg-white/10 text-white text-xs font-medium">
            {Math.min(currentIndex + 1, currentQuizApp.length)} / {currentQuizApp.length}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-300">Répondues</span>
          <span className="inline-flex items-center justify-center px-2 py-1 rounded-md bg-emerald-600/20 text-emerald-300 text-xs font-medium">
            {answeredQuestions.size}
          </span>
        </div>
      </div>

      {currentIndex === currentQuizApp.length ? (
        <div className="p-6 flex flex-col items-center justify-center text-center">
          <h2 className="text-2xl font-bold text-white">Quiz terminé !</h2>
          <p className="mt-2 text-slate-300">Score final : 
            <span className="ml-1 font-semibold text-indigo-400">{score}</span>
            <span className="text-slate-400">/{currentQuizApp.length}</span>
          </p>
          <button
            onClick={resetQuiz}
            className="mt-5 inline-flex items-center justify-center px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium shadow-lg shadow-indigo-600/20"
          >
            Recommencer
          </button>
        </div>
      ) : (
        <div className="p-6">
          {quiz && (
            <div className="space-y-5">
              <p className="text-lg md:text-xl font-semibold text-white leading-snug">
                {quiz.question}
              </p>
              <div className="space-y-3">
                {quiz.options.map((reponse, index) => (
                  <label key={index} htmlFor={`question-${quiz.id}-option-${index}`} className="flex items-center gap-3 p-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 cursor-pointer transition">
                    <input
                      type="radio"
                      name={`question-${quiz.id}`}
                      value={reponse}
                      id={`question-${quiz.id}-option-${index}`}
                      checked={currentAnswer === reponse}
                      onChange={() =>
                        dispatch({
                          type: "answer",
                          payload: reponse,
                          questionId: quiz.id,
                        })
                      }
                      className="h-4 w-4 text-indigo-600 focus:ring-indigo-500"
                    />
                    <span className="text-slate-200">{reponse}</span>
                  </label>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4">
                <button
                  onClick={() => decrease()}
                  disabled={currentIndex === 0}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/10 text-slate-200 hover:bg-white/10 disabled:opacity-50"
                >
                  ← Précédent
                </button>
                <button
                  onClick={() => increase()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20"
                >
                  Suivant →
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
