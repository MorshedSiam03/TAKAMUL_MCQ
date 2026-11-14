function ClockIcon() {
  return (
    <svg className="h-9 w-9 shrink-0 max-[600px]:h-6 max-[600px]:w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 6.5V12l3.5 2" strokeLinecap="round" />
    </svg>
  );
}

function ExamHeader({
  currentQuestion,
  totalQuestions,
  answeredCount,
  title,
  remainingSeconds,
  onChangeCategory,
  onFinishExam,
}) {
  const remainingHours = String(Math.floor(remainingSeconds / 3600)).padStart(2, '0');
  const remainingMinutes = String(Math.floor((remainingSeconds % 3600) / 60)).padStart(2, '0');
  const remainingRemainder = String(remainingSeconds % 60).padStart(2, '0');
  const progress = totalQuestions ? Math.round((answeredCount / totalQuestions) * 100) : 0;

  return (
    <>
      <header className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-6 bg-[linear-gradient(120deg,rgb(27,82,87),rgb(36,109,115)_58%,rgb(54,132,136))] px-5 py-3 font-sans text-white max-[600px]:grid-cols-[auto_minmax(0,1fr)] max-[600px]:gap-3 max-[600px]:px-3">
        <div className="text-lg font-bold leading-tight text-[#cfe6e7] max-[600px]:text-sm">
          <p className="m-0">Question: {currentQuestion + 1}</p>
          <p className="m-0">Type: 1</p>
        </div>

        <div
          className="flex items-center justify-center gap-3 text-[#e4f2f3] max-[600px]:justify-end max-[600px]:gap-2"
          aria-label={`Time remaining ${remainingHours} hours ${remainingMinutes} minutes ${remainingRemainder} seconds`}
        >
          <ClockIcon />
          <div className="leading-tight">
            <span className="block text-sm max-[600px]:text-[11px]">Time remaining for section</span>
            <strong className="font-mono text-2xl max-[600px]:text-lg">
              {remainingHours}:{remainingMinutes}:{remainingRemainder}
            </strong>
          </div>
        </div>

        <div className="flex items-center gap-5 max-[600px]:col-span-2 max-[600px]:justify-between max-[600px]:gap-3">
          <div className="w-44 text-center max-[600px]:w-auto max-[600px]:flex-1">
            <div className="h-3 overflow-hidden rounded-full bg-white/25" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
              <div className="h-full rounded-full bg-[#f2c15b] transition-[width] duration-300" style={{ width: `${progress}%` }} />
            </div>
            <span className="mt-1 block text-sm text-[#cfe6e7] max-[600px]:text-xs">progress {progress}%</span>
          </div>
          <button
            className="rounded-md bg-[#d9363e] px-6 py-3 text-lg font-bold text-white shadow transition hover:bg-[#ae252d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white max-[600px]:px-4 max-[600px]:py-2 max-[600px]:text-sm"
            type="button"
            onClick={onFinishExam}
          >
            সমাপ্ত করুন
          </button>
        </div>
      </header>

      <div className="flex items-center justify-between gap-4 border-b border-[#c4dcdd] bg-[#e4f2f3] px-5 py-2 font-sans max-[600px]:px-3">
        <p className="m-0 min-w-0 truncate text-xl text-[#3f6e72] max-[600px]:text-sm">
          <strong className="text-[#1b5257]">Test:</strong> {title}
        </p>
        <button
          className="shrink-0 rounded border border-[#9cc5c7] bg-white/60 px-3 py-1 text-xs font-semibold text-[#1b5257] transition hover:bg-white"
          type="button"
          onClick={onChangeCategory}
        >
          Change test
        </button>
      </div>
    </>
  );
}

export default ExamHeader;
