import { useEffect, useRef } from 'react';

function QuizFooter({
  totalQuestions,
  currentQuestion,
  selectedAnswers,
  onQuestionSelect,
}) {
  const currentButtonRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    currentButtonRef.current?.scrollIntoView({ block: 'nearest' });
  }, [currentQuestion]);

  const scrollUp = () => listRef.current?.scrollBy({ top: -200, behavior: 'smooth' });
  const scrollDown = () => listRef.current?.scrollBy({ top: 200, behavior: 'smooth' });

  return (
    <aside className="flex h-full min-h-0 flex-col bg-[#eef6f6] py-3 font-sans" aria-label="Question navigator">
      <button
        className="mx-auto mb-2 grid h-9 w-16 place-items-center rounded text-[#1b5257] transition hover:bg-[#c3dfe0] max-[600px]:w-10"
        type="button"
        onClick={scrollUp}
        aria-label="Scroll questions up"
      >
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <path d="M6 15l6-6 6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div ref={listRef} className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overscroll-contain px-3 max-[600px]:px-1.5 [scrollbar-width:none]">
        {Array.from({ length: totalQuestions }, (_, index) => {
          const isAnswered = selectedAnswers[index] !== undefined;
          const isCurrent = index === currentQuestion;

          return (
            <button
              className={`relative h-11 w-full shrink-0 rounded text-base font-semibold transition-colors max-[600px]:h-9 max-[600px]:text-sm ${
                isCurrent
                  ? 'bg-[#7fb7ba] text-[#1b5257] [clip-path:polygon(0_0,85%_0,100%_50%,85%_100%,0_100%)]'
                  : isAnswered
                    ? 'bg-[#a9d0d2] text-[#1b5257]'
                    : 'bg-[#d3e8e9] text-[#5b7f82] hover:bg-[#c3dfe0]'
              }`}
              type="button"
              key={index}
              ref={isCurrent ? currentButtonRef : null}
              onClick={() => onQuestionSelect(index)}
              aria-label={`Go to question ${index + 1}${isAnswered ? ', answered' : ''}`}
              aria-current={isCurrent ? 'step' : undefined}
            >
              {index + 1}
              {isAnswered && !isCurrent && (
                <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#1b5257]" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      <button
        className="mx-auto mt-2 grid h-9 w-16 place-items-center rounded text-[#1b5257] transition hover:bg-[#c3dfe0] max-[600px]:w-10"
        type="button"
        onClick={scrollDown}
        aria-label="Scroll questions down"
      >
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </aside>
  );
}

export default QuizFooter;
