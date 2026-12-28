import ZoomableImage from './ZoomableImage';

// New trades have questions of 70-80 words: long text is set a little smaller, with more line spacing.
const LONG_QUESTION = 220;

function QuestionCard({ question, questionNumber, selectedAnswer, onSelect }) {
  return (
    <div className="min-h-full rounded border border-[#c4dcdd] bg-[#f7fbfb] p-8 shadow-inner max-[900px]:p-6 max-[600px]:p-4">
      <p className="mb-3 font-sans text-sm font-bold text-[#5b7f82]">Question {questionNumber}</p>
      {question.image && (
        <ZoomableImage key={question.image} src={question.image} alt={question.imageAlt || 'প্রশ্নের ছবি'} />
      )}
      <h2
        className={`mb-6 w-full font-bold text-[#17212b] ${
          question.question.length > LONG_QUESTION
            ? 'text-[clamp(17px,1.8vw,24px)] leading-[1.7]'
            : 'text-[clamp(18px,2.2vw,28px)] leading-snug'
        }`}
      >
        {question.question}
      </h2>
      <div className="grid w-full gap-5 max-[600px]:gap-4">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === index;
          const letter = String.fromCharCode(65 + index);
          return (
            <div className="flex items-center gap-4 max-[600px]:gap-2" key={option}>
              <span className="w-6 shrink-0 text-center font-sans text-lg text-[#5b7f82] max-[600px]:w-4 max-[600px]:text-sm" aria-hidden="true">
                {letter}
              </span>
              <button
                className={`flex min-h-16 w-full items-center justify-start border-2 px-5 py-3 text-left text-base leading-relaxed text-[#17212b] transition-colors sm:text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b5257] max-[600px]:min-h-12 max-[600px]:px-3 ${
                  isSelected
                    ? 'border-[#e7a52b] bg-[#f9e4a8]'
                    : 'border-[#1b5257] bg-white hover:bg-[#eef6f6]'
                }`}
                type="button"
                aria-pressed={isSelected}
                aria-label={`${letter}: ${option}`}
                onClick={() => onSelect(index)}
              >
                <span className="min-w-0">{option}</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default QuestionCard;
