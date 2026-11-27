import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { QuizHeader } from './components/QuizHeader';
import { ResilientImage } from './components/ResilientImage';
import { getResultSummary, NATURE_QUESTIONS } from './data/questions';
import {
  playCorrectSound,
  playStepSound,
  playVictorySound,
  playWrongSound,
} from './utils/sound';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'GAME_OVER';

interface AnswerRecord {
  questionId: number;
  selectedIndex: number;
  isCorrect: boolean;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

const TOPIC_ACCENTS: Record<string, string> = {
  Animals: 'text-amber-700',
  Birds: 'text-sky-700',
  Plants: 'text-emerald-700',
  Trees: 'text-green-800',
  Forests: 'text-teal-800',
  Water: 'text-cyan-700',
  Environment: 'text-lime-700',
};

const FOREST_BG_URL =
  '/src/assets/images/nature_forest_background_1795771961462.jpg';
const WELCOME_ILLUSTRATION_URL =
  '/src/assets/images/nature_welcome_illustration_1795771961798.jpg';
const VICTORY_ILLUSTRATION_URL =
  '/src/assets/images/nature_victory_meadow_1795771961336.jpg';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [bgFailed, setBgFailed] = useState(false);

  const totalQuestions = NATURE_QUESTIONS.length;
  const currentQuestion = NATURE_QUESTIONS[currentIndex];
  const hasAnswered = selectedOption !== null;
  const isLastQuestion = currentIndex === totalQuestions - 1;

  const startNewGame = useCallback(() => {
    playStepSound(soundEnabled);
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setAnswers([]);
    setGameState('PLAYING');
  }, [soundEnabled]);

  const handleSelectOption = useCallback(
    (optionIndex: number) => {
      if (selectedOption !== null) return;
      const isCorrect = optionIndex === currentQuestion.correctIndex;
      setSelectedOption(optionIndex);

      if (isCorrect) {
        setScore((prev) => prev + 1);
        playCorrectSound(soundEnabled);
      } else {
        playWrongSound(soundEnabled);
      }

      setAnswers((prev) => [
        ...prev,
        {
          questionId: currentQuestion.id,
          selectedIndex: optionIndex,
          isCorrect,
        },
      ]);
    },
    [currentQuestion, selectedOption, soundEnabled]
  );

  const handleNextQuestion = useCallback(() => {
    if (selectedOption === null) return;
    if (isLastQuestion) {
      playVictorySound(soundEnabled);
      setGameState('GAME_OVER');
    } else {
      playStepSound(soundEnabled);
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    }
  }, [isLastQuestion, selectedOption, soundEnabled]);

  // Keyboard support: 1-4 to pick an option, Enter/Space to advance
  useEffect(() => {
    if (gameState !== 'PLAYING') return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (selectedOption === null) {
        if (['1', '2', '3', '4'].includes(event.key)) {
          const idx = Number(event.key) - 1;
          handleSelectOption(idx);
        }
      } else if (event.key === 'Enter') {
        event.preventDefault();
        handleNextQuestion();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, selectedOption, handleSelectOption, handleNextQuestion]);

  const progressPercent =
    ((currentIndex + (hasAnswered ? 1 : 0)) / totalQuestions) * 100;
  const resultSummary = getResultSummary(score, totalQuestions);
  const percentage = Math.round((score / totalQuestions) * 100);

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden selection:bg-emerald-200 selection:text-emerald-950">
      {/* Forest & Nature Background Layer */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-emerald-950 via-green-900 to-teal-950">
        {!bgFailed && (
          <img
            src={FOREST_BG_URL}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className="h-full w-full object-cover"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-emerald-950/60 via-emerald-950/45 to-emerald-950/75 backdrop-blur-[1px]"
        />
      </div>

      {/* Top Navigation / HUD Bar */}
      <QuizHeader
        isPlaying={gameState === 'PLAYING'}
        questionNumber={currentIndex + 1}
        totalQuestions={totalQuestions}
        score={score}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
        onRestart={startNewGame}
      />

      {/* Main Content Stage */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-6 sm:py-10">
        <AnimatePresence mode="wait">
          {gameState === 'TITLE_MENU' && (
            <motion.section
              key="title-menu"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-5xl rounded-3xl bg-[#FAFDF9]/95 shadow-2xl border border-white/60 overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Left Content Column */}
                <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
                  <p className="text-xs sm:text-sm font-semibold text-emerald-700 tracking-wide mb-3">
                    🌿 Animals · Birds · Plants · Forests · Water
                  </p>

                  <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-emerald-950 leading-[1.12] tracking-tight text-balance mb-4">
                    Explore the Wonders of Nature
                  </h1>

                  <p className="text-base sm:text-lg text-emerald-900/80 leading-relaxed mb-7 max-w-xl">
                    Test your knowledge with 10 fun, colourful questions about
                    wildlife, tall trees, oceans, and caring for our planet.
                  </p>

                  {/* Unboxed Feature Strip */}
                  <div className="grid grid-cols-3 gap-4 py-4 border-y border-emerald-900/10 mb-8">
                    <div>
                      <div className="font-display text-xl sm:text-2xl font-bold text-emerald-800 tabular-nums">
                        10
                      </div>
                      <div className="text-xs sm:text-sm text-emerald-900/70">
                        Fun Questions
                      </div>
                    </div>
                    <div>
                      <div className="font-display text-xl sm:text-2xl font-bold text-emerald-800 tabular-nums">
                        4
                      </div>
                      <div className="text-xs sm:text-sm text-emerald-900/70">
                        Choices Each
                      </div>
                    </div>
                    <div>
                      <div className="font-display text-xl sm:text-2xl font-bold text-emerald-800">
                        🌍
                      </div>
                      <div className="text-xs sm:text-sm text-emerald-900/70">
                        Nature Facts
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={startNewGame}
                      className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 active:scale-[0.98] text-white font-display text-base sm:text-lg font-bold shadow-lg shadow-emerald-700/25 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 cursor-pointer"
                    >
                      <Play className="w-5 h-5 fill-current shrink-0" aria-hidden="true" />
                      <span>Start Game</span>
                    </button>

                    <span className="text-sm text-emerald-900/65">
                      No sign-up needed · Play anytime
                    </span>
                  </div>
                </div>

                {/* Right Illustration Column */}
                <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] lg:min-h-full bg-emerald-100">
                  <ResilientImage
                    src={WELCOME_ILLUSTRATION_URL}
                    alt="Colourful forest illustration with pine trees, wildflowers, a winding blue river, butterflies, and a cheerful bluebird"
                    fallbackTitle="Welcome to the Forest"
                    className="w-full h-full object-cover lg:absolute lg:inset-0"
                  />
                </div>
              </div>
            </motion.section>
          )}

          {gameState === 'PLAYING' && (
            <motion.section
              key={`question-${currentQuestion.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-3xl rounded-3xl bg-[#FAFDF9]/95 shadow-2xl border border-white/60 p-5 sm:p-8 lg:p-10"
            >
              {/* Progress & Score Metadata Row (Zero-Pill Unboxed Text) */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <span className="text-lg" aria-hidden="true">
                    {currentQuestion.emoji}
                  </span>
                  <span className={TOPIC_ACCENTS[currentQuestion.topic] ?? 'text-emerald-700'}>
                    {currentQuestion.topic}
                  </span>
                  <span aria-hidden="true" className="text-emerald-900/30">
                    ·
                  </span>
                  <span className="text-emerald-900/75 tabular-nums">
                    Question {currentIndex + 1} of {totalQuestions}
                  </span>
                </div>

                <div className="text-sm font-bold text-emerald-800 tabular-nums">
                  Score: {score} / {totalQuestions}
                </div>
              </div>

              {/* Smooth Progress Bar */}
              <div
                className="w-full h-2.5 bg-emerald-100 rounded-full overflow-hidden mb-7"
                role="progressbar"
                aria-valuenow={currentIndex + (hasAnswered ? 1 : 0)}
                aria-valuemin={0}
                aria-valuemax={totalQuestions}
                aria-label="Quiz progress"
              >
                <motion.div
                  className="h-full bg-gradient-to-r from-emerald-500 via-green-500 to-lime-500 rounded-full"
                  initial={false}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>

              {/* Question Prompt */}
              <h2 className="font-display text-xl sm:text-2xl lg:text-[1.75rem] font-bold text-emerald-950 leading-snug text-balance mb-6">
                {currentQuestion.question}
              </h2>

              {/* 4 Multiple-Choice Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {currentQuestion.options.map((optionText, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrectOption = idx === currentQuestion.correctIndex;

                  let cardClasses =
                    'bg-white border-2 border-emerald-100 text-emerald-950 hover:border-emerald-400 hover:bg-emerald-50/70 shadow-xs';
                  let letterClasses =
                    'bg-emerald-100 text-emerald-800 border border-emerald-200';

                  if (hasAnswered) {
                    if (isCorrectOption) {
                      cardClasses =
                        'bg-emerald-50 border-2 border-emerald-600 text-emerald-950 shadow-sm';
                      letterClasses =
                        'bg-emerald-600 text-white border border-emerald-600';
                    } else if (isSelected && !isCorrectOption) {
                      cardClasses =
                        'bg-rose-50 border-2 border-rose-500 text-rose-950 shadow-sm';
                      letterClasses =
                        'bg-rose-600 text-white border border-rose-600';
                    } else {
                      cardClasses =
                        'bg-white/70 border-2 border-emerald-100/70 text-emerald-900/50';
                      letterClasses =
                        'bg-emerald-50 text-emerald-700/50 border border-emerald-100';
                    }
                  }

                  return (
                    <button
                      key={optionText}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`group flex items-center justify-between gap-3 w-full min-h-[64px] p-4 rounded-2xl text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
                        hasAnswered ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'
                      } ${cardClasses}`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`w-8 h-8 rounded-xl flex items-center justify-center font-display text-sm font-bold shrink-0 transition-colors ${letterClasses}`}
                        >
                          {OPTION_LETTERS[idx]}
                        </span>
                        <span className="text-sm sm:text-base font-semibold leading-snug">
                          {optionText}
                        </span>
                      </div>

                      {hasAnswered && isCorrectOption && (
                        <CheckCircle2
                          className="w-5 h-5 text-emerald-600 shrink-0"
                          aria-label="Correct answer"
                        />
                      )}
                      {hasAnswered && isSelected && !isCorrectOption && (
                        <XCircle
                          className="w-5 h-5 text-rose-600 shrink-0"
                          aria-label="Wrong answer"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Instant Right/Wrong Feedback & Next Question Action */}
              <AnimatePresence>
                {hasAnswered && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className={`mt-6 rounded-2xl border p-4 sm:p-5 ${
                      selectedOption === currentQuestion.correctIndex
                        ? 'bg-emerald-50/90 border-emerald-200'
                        : 'bg-rose-50/90 border-rose-200'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 font-display text-base sm:text-lg font-bold">
                          {selectedOption === currentQuestion.correctIndex ? (
                            <>
                              <CheckCircle2
                                className="w-5 h-5 text-emerald-600 shrink-0"
                                aria-hidden="true"
                              />
                              <span className="text-emerald-900">
                                Correct! Well done! 🌟
                              </span>
                            </>
                          ) : (
                            <>
                              <XCircle
                                className="w-5 h-5 text-rose-600 shrink-0"
                                aria-hidden="true"
                              />
                              <span className="text-rose-900">
                                Wrong answer — the right choice is{' '}
                                <span className="underline decoration-rose-400 underline-offset-2">
                                  {currentQuestion.options[currentQuestion.correctIndex]}
                                </span>
                              </span>
                            </>
                          )}
                        </div>
                        <p className="text-sm text-emerald-950/80 leading-relaxed">
                          {currentQuestion.funFact}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={handleNextQuestion}
                        className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-[0.98] text-white font-display text-sm sm:text-base font-bold shadow-md shadow-emerald-700/20 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 cursor-pointer"
                      >
                        <span>
                          {isLastQuestion ? 'See Results' : 'Next Question'}
                        </span>
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.section>
          )}

          {gameState === 'GAME_OVER' && (
            <motion.section
              key="game-over"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-4xl rounded-3xl bg-[#FAFDF9]/95 shadow-2xl border border-white/60 overflow-hidden"
            >
              {/* Top Celebration Banner */}
              <div className="grid grid-cols-1 md:grid-cols-12 items-stretch border-b border-emerald-900/10">
                <div className="md:col-span-5 relative min-h-[200px] sm:min-h-[240px] bg-emerald-100">
                  <ResilientImage
                    src={VICTORY_ILLUSTRATION_URL}
                    alt="Sunny green meadow with wildflowers, butterflies, soaring birds, and a mountain lake"
                    fallbackTitle="Nature Meadow"
                    className="w-full h-full object-cover md:absolute md:inset-0"
                  />
                </div>

                <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700 mb-2">
                    <Trophy className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
                    <span>Quiz Complete · {percentage}% Score</span>
                  </div>

                  <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-emerald-950 tracking-tight text-balance mb-2">
                    <span className="mr-2" aria-hidden="true">
                      {resultSummary.emoji}
                    </span>
                    {resultSummary.title}
                  </h1>

                  <p className="text-base text-emerald-900/80 leading-relaxed mb-6">
                    {resultSummary.message}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-emerald-900/10">
                    <div>
                      <div className="text-xs font-semibold text-emerald-800/70">
                        Total Score
                      </div>
                      <div className="font-display text-3xl font-extrabold text-emerald-700 tabular-nums">
                        {score} / {totalQuestions}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={startNewGame}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 active:scale-[0.98] text-white font-display text-base font-bold shadow-lg shadow-emerald-700/25 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Play Again</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Quick 10-Question Answer Review */}
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold text-emerald-950">
                    Your Nature Journey Review
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {NATURE_QUESTIONS.map((q, idx) => {
                    const record = answers.find((a) => a.questionId === q.id);
                    const isCorrect = record?.isCorrect ?? false;

                    return (
                      <div
                        key={q.id}
                        className={`flex items-start gap-3 p-3.5 rounded-2xl border ${
                          isCorrect
                            ? 'bg-emerald-50/70 border-emerald-200/80'
                            : 'bg-rose-50/70 border-rose-200/80'
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2
                            className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5"
                            aria-label="Correct"
                          />
                        ) : (
                          <XCircle
                            className="w-5 h-5 text-rose-600 shrink-0 mt-0.5"
                            aria-label="Wrong"
                          />
                        )}
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-emerald-900/65 mb-0.5 tabular-nums">
                            {q.emoji} {q.topic} · Q{idx + 1}
                          </div>
                          <p className="text-sm font-semibold text-emerald-950 leading-snug">
                            {q.options[q.correctIndex]}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Quiet Footer */}
      <footer className="w-full max-w-5xl mx-auto px-4 sm:px-6 pb-5 pt-2 text-center text-xs sm:text-sm text-emerald-100/80">
        <span>Explore, learn, and protect our living planet 🌍</span>
      </footer>
    </div>
  );
}
