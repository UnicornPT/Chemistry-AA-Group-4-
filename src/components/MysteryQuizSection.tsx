import { useState } from 'react';
import { MYSTERY_QUESTIONS, checkMysteryAnswer } from '../chemistry/halogens';
import { HelpCircle, ArrowRight, RotateCcw, CheckCircle2, XCircle } from 'lucide-react';

export function MysteryQuizSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = MYSTERY_QUESTIONS[currentIndex];
  const checkResult =
    selectedOption !== null
      ? checkMysteryAnswer(currentQuestion.id, selectedOption)
      : null;

  const handleSelectOption = (optionId: string) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionId);
    const res = checkMysteryAnswer(currentQuestion.id, optionId);
    if (res.isCorrect) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= MYSTERY_QUESTIONS.length) {
      setIsFinished(true);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
    setShowHint(false);
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setShowHint(false);
    setIsFinished(false);
  };

  return (
    <section
      id="quiz"
      className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8"
      aria-labelledby="quiz-heading"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <p className="text-xs font-medium text-sky-700">
            Mini-Quiz Mode · IGCSE 0620 Practice
          </p>
          <h2 id="quiz-heading" className="text-2xl font-semibold text-slate-900 mt-1">
            Predict the Mystery Element
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Inspect the lab clues and predict the unknown halogen or its Group VII trend.
          </p>
        </div>

        <div
          className="font-mono-chem text-sm font-semibold text-slate-900 shrink-0"
          data-testid="quiz-score"
        >
          Score: {score} / {MYSTERY_QUESTIONS.length}
        </div>
      </div>

      {isFinished ? (
        <div
          className="mt-6 bg-slate-50 border border-slate-200 rounded-xl p-8 text-center max-w-2xl mx-auto"
          data-testid="quiz-summary"
        >
          <p className="text-xs font-medium text-sky-700">Quiz Complete</p>
          <h3 className="text-2xl font-semibold text-slate-900 mt-1">
            You scored {score} out of {MYSTERY_QUESTIONS.length}
          </h3>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            {score === MYSTERY_QUESTIONS.length
              ? 'Excellent mastery of Group VII halogen states, colours, displacement reactions, and periodic trends.'
              : score >= 4
              ? 'Strong IGCSE 0620 understanding! Review any missed explanations in the lab explorer above.'
              : 'Good effort! Test Cl₂, Br₂, and I₂ in the Lab Explorer and Displacement Bench above, then try again.'}
          </p>
          <button
            type="button"
            onClick={handleRestart}
            className="mt-6 px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Play Again
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6 items-start">
          {/* Left: Mystery Specimen Jar + Lab Clues */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200/80 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span className="font-semibold text-slate-900">{currentQuestion.badge}</span>
              <span>{currentQuestion.specimen.stateLabel}</span>
            </div>

            <div className="flex items-center justify-center bg-white border border-slate-200/70 rounded-lg py-3">
              <svg
                viewBox="0 0 180 165"
                className="w-40 h-36"
                role="img"
                aria-label={`Mystery sealed flask: ${currentQuestion.specimen.stateLabel}`}
              >
                <defs>
                  <clipPath id={`mystery-clip-${currentQuestion.id}`}>
                    <path d="M72 24 L72 56 L36 122 Q30 136 44 144 L136 144 Q150 136 144 122 L108 56 L108 24 Z" />
                  </clipPath>
                </defs>
                <g clipPath={`url(#mystery-clip-${currentQuestion.id})`}>
                  <rect x="20" y="20" width="140" height="130" fill="#FFFFFF" />
                  {currentQuestion.specimen.hasGas && (
                    <rect
                      x="20"
                      y="20"
                      width="140"
                      height="130"
                      fill={currentQuestion.specimen.fillColor}
                      opacity="0.45"
                    />
                  )}
                  {currentQuestion.specimen.vapourColor && (
                    <rect
                      x="20"
                      y="20"
                      width="140"
                      height="110"
                      fill={currentQuestion.specimen.vapourColor}
                      opacity="0.28"
                    />
                  )}
                  {currentQuestion.specimen.hasLiquid && (
                    <rect
                      x="20"
                      y="108"
                      width="140"
                      height="42"
                      fill={currentQuestion.specimen.fillColor}
                      opacity="0.9"
                    />
                  )}
                  {currentQuestion.specimen.hasCrystals && (
                    <polygon
                      points="46,144 62,124 78,136 94,120 112,134 128,122 138,144"
                      fill={currentQuestion.specimen.fillColor}
                    />
                  )}
                </g>
                <rect x="68" y="12" width="44" height="14" rx="2" fill="#475569" />
                <path
                  d="M72 24 L72 56 L36 122 Q30 136 44 144 L136 144 Q150 136 144 122 L108 56 L108 24"
                  fill="none"
                  stroke="#64748B"
                  strokeWidth="2.5"
                />
                <text
                  x="90"
                  y="95"
                  textAnchor="middle"
                  fill="#0F172A"
                  fontSize="26"
                  fontWeight="700"
                  fontFamily="Outfit, sans-serif"
                  opacity="0.72"
                >
                  ?
                </text>
              </svg>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-700">Lab Clues</p>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {currentQuestion.clues.map((clue, idx) => (
                  <li key={idx} className="bg-white border border-slate-200/80 rounded-lg px-3 py-2">
                    {clue}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <button
                type="button"
                aria-expanded={showHint}
                onClick={() => setShowHint((prev) => !prev)}
                className="text-xs font-medium text-sky-700 hover:text-sky-800 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                {showHint ? 'Hide Clue Hint' : 'Show Clue Hint'}
              </button>
              {showHint && (
                <p className="mt-2 text-xs text-slate-600 bg-white border border-slate-200 rounded-lg p-3 leading-relaxed">
                  {currentQuestion.hint}
                </p>
              )}
            </div>
          </div>

          {/* Right: Prompt, Options, Instant Explanation */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 leading-snug">
                {currentQuestion.prompt}
              </h3>

              <div className="mt-4 grid grid-cols-1 gap-2.5" role="group" aria-label="Answer options">
                {currentQuestion.options.map((opt) => {
                  const isSelected = selectedOption === opt.id;
                  const isCorrectOpt = currentQuestion.correctOptionId === opt.id;

                  let buttonStyle =
                    'bg-white border-slate-200 text-slate-800 hover:bg-slate-50 hover:border-slate-300';
                  if (selectedOption !== null) {
                    if (isCorrectOpt) {
                      buttonStyle = 'bg-emerald-50 border-emerald-600 text-emerald-950';
                    } else if (isSelected && !isCorrectOpt) {
                      buttonStyle = 'bg-rose-50 border-rose-600 text-rose-950';
                    } else {
                      buttonStyle = 'bg-slate-50 border-slate-200 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={selectedOption !== null}
                      onClick={() => handleSelectOption(opt.id)}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${buttonStyle}`}
                    >
                      <span>{opt.label}</span>
                      {selectedOption !== null && isCorrectOpt && (
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-700 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      {selectedOption !== null && isSelected && !isCorrectOpt && (
                        <XCircle
                          className="w-4 h-4 text-rose-700 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {checkResult && (
              <div
                className={`rounded-xl border p-4 space-y-3 ${
                  checkResult.isCorrect
                    ? 'bg-emerald-50/70 border-emerald-200'
                    : 'bg-amber-50/70 border-amber-200'
                }`}
                data-testid="quiz-feedback"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-900">
                    {checkResult.isCorrect ? '✓ Correct Prediction' : '✕ Not quite — check the trend'}
                  </p>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {checkResult.explanation}
                </p>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  {currentIndex + 1 >= MYSTERY_QUESTIONS.length ? 'View Final Score' : 'Next Mystery'}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
