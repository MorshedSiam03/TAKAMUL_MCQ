function QuestionFooter({
  answeredCount,
  totalQuestions,
  isAnswerSelected,
  isFirstQuestion,
  isLastQuestion,
  onBack,
  onNext,
}) {
  const buttonClass =
    'min-w-44 cursor-pointer rounded-md border border-white bg-white px-6 py-3 font-sans text-xl font-semibold text-[#1b5257] shadow-sm transition hover:bg-[#e4f2f3] disabled:cursor-not-allowed disabled:opacity-50 max-[600px]:min-w-0 max-[600px]:flex-1 max-[600px]:px-3 max-[600px]:text-base';

  return (
    <footer className="flex shrink-0 items-center justify-between gap-4 bg-[linear-gradient(120deg,rgb(27,82,87),rgb(36,109,115)_58%,rgb(54,132,136))] px-5 pb-6 pt-3 font-sans max-[600px]:px-3 max-[600px]:pb-4">
      <span className="text-sm text-[#cfe6e7] max-[600px]:hidden">
        {answeredCount} / {totalQuestions} answered
      </span>
      <div className="flex gap-3 max-[600px]:w-full">
        <button className={buttonClass} type="button" onClick={onBack} disabled={isFirstQuestion}>
          &lt; পিছনে
        </button>
        <button className={buttonClass} type="button" onClick={onNext} disabled={!isAnswerSelected}>
          {isLastQuestion ? 'জমা দিন' : 'এগিয়ে যান >'}
        </button>
      </div>
    </footer>
  );
}

export default QuestionFooter;
