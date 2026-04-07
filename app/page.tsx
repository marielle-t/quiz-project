'use client';

import { useState } from 'react';
import Image from 'next/image';
import { questions, runnerTypes, RunnerTypeKey } from './_lib/quiz-data';

type Phase = 'intro' | 'questions' | 'results';

interface Result {
  key: RunnerTypeKey;
  name: string;
  tagline: string;
  image: string;
  percentage: number;
}

export default function Home() {
  const [phase, setPhase] = useState<Phase>('intro');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<RunnerTypeKey[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<RunnerTypeKey | null>(null);

  function startQuiz() {
    setPhase('questions');
    setCurrentQuestion(0);
    setAnswers([]);
    setSelectedAnswer(null);
  }

  function handleAnswerSelect(type: RunnerTypeKey) {
    setSelectedAnswer(type);
  }

  function handleNext() {
    if (selectedAnswer === null) return;
    const newAnswers = [...answers, selectedAnswer];
    if (currentQuestion + 1 < questions.length) {
      setAnswers(newAnswers);
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      setAnswers(newAnswers);
      setPhase('results');
    }
  }

  function computeResults(): Result[] {
    const counts: Record<RunnerTypeKey, number> = { U: 0, M: 0, H: 0, S: 0 };
    answers.forEach((a) => counts[a]++);
    return runnerTypes
      .map((rt) => ({
        key: rt.key,
        name: rt.name,
        tagline: rt.tagline,
        image: rt.image,
        percentage: Math.round((counts[rt.key] / questions.length) * 100),
      }))
      .sort((a, b) => b.percentage - a.percentage);
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center p-4">
      <div className="w-full max-w-xl">

        {/* INTRO */}
        {phase === 'intro' && (
          <div className="bg-white rounded-3xl shadow-2xl p-10 text-center">
            <div className="inline-block bg-gradient-to-r from-violet-500 to-blue-500 text-white text-sm font-bold px-4 py-1.5 rounded-full mb-6">
              Personality Quiz
            </div>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
              What Distance Runner Are You?
            </h1>
            <p className="text-gray-500 text-lg mb-8">
              6 questions. Zero judgment. (Okay, maybe a little judgment.)
            </p>
            <button
              onClick={startQuiz}
              className="bg-gradient-to-r from-violet-500 to-blue-500 text-white font-bold text-lg px-10 py-4 rounded-2xl hover:from-violet-600 hover:to-blue-600 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
            >
              Start Quiz
            </button>
          </div>
        )}

        {/* QUESTIONS */}
        {phase === 'questions' && (
          <div className="bg-white rounded-3xl shadow-2xl p-8">
            {/* Progress */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-bold text-violet-600">
                  Question {currentQuestion + 1} of {questions.length}
                </span>
                <span className="text-sm font-semibold text-gray-400">
                  {Math.round(progress)}%
                </span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-violet-500 to-blue-500 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Question */}
            <h2 className="text-2xl font-extrabold text-gray-900 mb-6">
              {questions[currentQuestion].text}
            </h2>

            {/* Answers */}
            <div className="flex flex-col gap-3 mb-8">
              {questions[currentQuestion].answers.map((answer, idx) => {
                const isSelected = selectedAnswer === answer.type;
                return (
                  <button
                    key={idx}
                    onClick={() => handleAnswerSelect(answer.type)}
                    className={`text-left px-5 py-4 rounded-2xl border-2 font-semibold transition-all
                      ${isSelected
                        ? 'border-violet-500 bg-violet-50 text-violet-700'
                        : 'border-gray-200 text-gray-700 hover:border-violet-300 hover:bg-violet-50/50'
                      }`}
                  >
                    {answer.text}
                  </button>
                );
              })}
            </div>

            {/* Next button */}
            <button
              onClick={handleNext}
              disabled={selectedAnswer === null}
              className={`w-full py-4 rounded-2xl font-bold text-lg transition-all
                ${selectedAnswer !== null
                  ? 'bg-gradient-to-r from-violet-500 to-blue-500 text-white hover:from-violet-600 hover:to-blue-600 shadow-lg hover:shadow-xl hover:-translate-y-0.5'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
            >
              {currentQuestion + 1 === questions.length ? 'See My Results' : 'Next Question'}
            </button>
          </div>
        )}

        {/* RESULTS */}
        {phase === 'results' && (
          <div className="bg-white rounded-3xl shadow-2xl p-8">
            <div className="text-center mb-8">
              <div className="inline-block bg-gradient-to-r from-violet-500 to-blue-500 text-white text-sm font-bold px-4 py-1.5 rounded-full mb-4">
                Your Results
              </div>
              <h2 className="text-3xl font-extrabold text-gray-900">
                Here&apos;s your runner profile
              </h2>
            </div>

            <div className="flex flex-col gap-4">
              {computeResults().map((result, idx) => (
                <div
                  key={result.key}
                  className={`rounded-2xl overflow-hidden border-2 transition-all
                    ${idx === 0
                      ? 'border-violet-500 shadow-lg'
                      : 'border-gray-100'
                    }`}
                >
                  {idx === 0 && (
                    <div className="bg-gradient-to-r from-violet-500 to-blue-500 text-white text-xs font-bold px-4 py-1.5 text-center tracking-wide uppercase">
                      Your Primary Runner Type
                    </div>
                  )}
                  <div className="flex items-center gap-4 p-4">
                    <div className="relative w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden">
                      <Image
                        src={result.image}
                        alt={result.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className={`font-extrabold text-base leading-tight ${idx === 0 ? 'text-violet-700' : 'text-gray-800'}`}>
                          {result.name}
                        </h3>
                        <span className={`font-extrabold text-xl ml-2 flex-shrink-0 ${idx === 0 ? 'text-violet-600' : 'text-gray-500'}`}>
                          {result.percentage}%
                        </span>
                      </div>
                      <p className="text-gray-500 text-sm mb-2">{result.tagline}</p>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all duration-500 ${idx === 0 ? 'bg-gradient-to-r from-violet-500 to-blue-500' : 'bg-gray-300'}`}
                          style={{ width: `${result.percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={startQuiz}
              className="mt-6 w-full py-4 rounded-2xl font-bold text-lg bg-gradient-to-r from-violet-500 to-blue-500 text-white hover:from-violet-600 hover:to-blue-600 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Retake Quiz
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
