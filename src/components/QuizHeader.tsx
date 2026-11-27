import { RotateCcw, Volume2, VolumeX } from 'lucide-react';

interface QuizHeaderProps {
  isPlaying: boolean;
  questionNumber: number;
  totalQuestions: number;
  score: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onRestart: () => void;
}

export function QuizHeader({
  isPlaying,
  questionNumber,
  totalQuestions,
  score,
  soundEnabled,
  onToggleSound,
  onRestart,
}: QuizHeaderProps) {
  return (
    <header className="w-full max-w-5xl mx-auto px-4 sm:px-6 pt-4 pb-2">
      <div className="flex items-center justify-between gap-4 sm:gap-8 rounded-2xl bg-emerald-950/75 backdrop-blur-md border border-emerald-200/20 px-4 sm:px-6 py-3 text-white shadow-lg">
        {/* Zone 1: Brand Title */}
        <div className="font-display text-lg sm:text-xl font-bold tracking-tight whitespace-nowrap shrink-0 flex items-center gap-2">
          <span aria-hidden="true">🌿</span>
          <span>Nature Quiz Game</span>
        </div>

        {/* Zone 2: Clean unboxed HUD text when playing */}
        {isPlaying ? (
          <div className="hidden sm:flex items-center gap-3 text-sm font-medium text-emerald-100 tabular-nums whitespace-nowrap shrink-0">
            <span>
              Question {questionNumber} of {totalQuestions}
            </span>
            <span aria-hidden="true" className="text-emerald-400">
              ·
            </span>
            <span>
              Score: {score} / {totalQuestions}
            </span>
          </div>
        ) : (
          <div className="hidden md:flex items-center gap-3 text-sm text-emerald-100/90 whitespace-nowrap shrink-0">
            <span>Animals</span>
            <span aria-hidden="true" className="text-emerald-400">
              ·
            </span>
            <span>Birds</span>
            <span aria-hidden="true" className="text-emerald-400">
              ·
            </span>
            <span>Forests</span>
            <span aria-hidden="true" className="text-emerald-400">
              ·
            </span>
            <span>Water</span>
            <span aria-hidden="true" className="text-emerald-400">
              ·
            </span>
            <span>Earth</span>
          </div>
        )}

        {/* Zone 3: Primary utility controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-xl text-xs sm:text-sm font-medium text-emerald-100 hover:text-white hover:bg-emerald-800/70 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-300 cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
          </button>

          {isPlaying && (
            <button
              type="button"
              onClick={onRestart}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-xl text-xs sm:text-sm font-medium bg-emerald-600 hover:bg-emerald-500 text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-300 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Restart</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
