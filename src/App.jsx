import { lazy, Suspense, useEffect, useState } from 'react';
import { Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import CategorySelect from './components/CategorySelect';
import ExamStartModal from './components/ExamStartModal';
import ExamCompleteScreen from './components/ExamCompleteScreen';
import ExamHeader from './components/ExamHeader';
import EndPage from './components/EndPage';
import QuestionCard from './components/QuestionCard';
import QuestionFooter from './components/QuestionFooter';
import QuizFooter from './components/QuizFooter';
import ResultScreen from './components/ResultScreen';
import useCategories from './lib/useCategories';
import { loadTradeQuestions } from './lib/tradeExam';

const ImageCredits = lazy(() => import('./components/ImageCredits'));

function getExamDurationSeconds(questionCount = 15) {
  return (questionCount || 15) * 2 * 60;
}

function shuffleQuestionOptions(question) {
  const options = question.options.map((option, index) => ({
    option,
    isCorrect: index === question.answer,
  }));

  for (let index = options.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [options[index], options[randomIndex]] = [options[randomIndex], options[index]];
  }

  return {
    ...question,
    options: options.map(({ option }) => option),
    answer: options.findIndex(({ isCorrect }) => isCorrect),
  };
}

function getRandomQuestions(bank, questionCount = 15, shouldShuffleOptions = false) {
  const shuffledQuestions = [...bank];

  for (let index = shuffledQuestions.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffledQuestions[index], shuffledQuestions[randomIndex]] = [
      shuffledQuestions[randomIndex],
      shuffledQuestions[index],
    ];
  }

  const randomQuestions = shuffledQuestions.slice(0, questionCount);
  return shouldShuffleOptions ? randomQuestions.map(shuffleQuestionOptions) : randomQuestions;
}

function ExamSetupRoute({ categories, loading, onStart, onBack }) {
  const { categoryId } = useParams();
  const category = categories.find((item) => item.id === categoryId);
  const tradeId = category?.tradeId;
  // A new trade's questions are downloaded here, when its exam is opened. Other categories already have theirs.
  const [trade, setTrade] = useState({ id: null, questions: null, failed: false });

  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!tradeId) return undefined;
    let active = true;
    loadTradeQuestions(tradeId).then(
      (questions) => active && setTrade({ id: tradeId, questions, failed: false }),
      (error) => {
        console.warn('Could not load the exam questions:', error);
        if (active) setTrade({ id: tradeId, questions: null, failed: true });
      },
    );
    return () => {
      active = false;
    };
  }, [tradeId, attempt]);

  let status = 'ready';
  if (tradeId && trade.id !== tradeId) status = 'loading';
  else if (tradeId && trade.failed) status = 'failed';

  if (!category) {
    // A section added in the admin panel may only exist in the list that is still downloading.
    if (loading) return <CategorySelect categories={categories} onSelect={() => {}} />;
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <CategorySelect categories={categories} onSelect={() => {}} />
      <ExamStartModal
        category={category}
        status={status}
        onRetry={() => {
          setTrade({ id: null, questions: null, failed: false });
          setAttempt((count) => count + 1);
        }}
        onStart={(name) => onStart(tradeId ? { ...category, questions: trade.questions } : category, name)}
        onBack={onBack}
      />
    </>
  );
}

function ExamRoute({
  selectedCategory,
  questions,
  currentQuestion,
  selectedAnswers,
  answeredCount,
  elapsedSeconds,
  isEndPage,
  onChangeCategory,
  onFinishRequest,
  onFinishConfirm,
  onFinishCancel,
  onQuestionSelect,
  onAnswerSelect,
  onBack,
  onNext,
  isFinished,
}) {
  const { categoryId } = useParams();

  if (!selectedCategory || selectedCategory.id !== categoryId || questions.length === 0) {
    return <Navigate to={selectedCategory ? `/setup/${categoryId}` : '/'} replace />;
  }

  if (isFinished) {
    return <Navigate to={`/result/${categoryId}`} replace />;
  }

  const question = questions[currentQuestion];
  const selectedAnswer = selectedAnswers[currentQuestion];
  const categoryQuestionCount = selectedCategory?.questionCount ?? questions.length ?? 15;
  const examDurationSeconds = getExamDurationSeconds(categoryQuestionCount);

  return (
    <main className="h-screen w-full overflow-hidden supports-[height:100dvh]:h-dvh bg-[#eef6f6] p-0">
      <section className="flex h-full min-h-0 w-full flex-col">
        <div className="shrink-0">
          <ExamHeader
            currentQuestion={currentQuestion}
            totalQuestions={questions.length}
            answeredCount={answeredCount}
            title={selectedCategory.title}
            remainingSeconds={Math.max(examDurationSeconds - elapsedSeconds, 0)}
            onChangeCategory={onChangeCategory}
            onFinishExam={onFinishRequest}
          />
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-[110px_minmax(0,1fr)] items-stretch max-[600px]:grid-cols-[56px_minmax(0,1fr)]">
          <QuizFooter
            answeredCount={answeredCount}
            totalQuestions={questions.length}
            currentQuestion={currentQuestion}
            selectedAnswers={selectedAnswers}
            onQuestionSelect={onQuestionSelect}
          />
          <div className="flex min-h-0 min-w-0 flex-col">
            <div className="flex min-h-0 min-w-0 flex-1 flex-col">
              <div key={currentQuestion} className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 max-[600px]:p-2">
                <QuestionCard
                  question={question}
                  questionNumber={currentQuestion + 1}
                  selectedAnswer={selectedAnswer}
                  onSelect={onAnswerSelect}
                />
              </div>
              <QuestionFooter
                answeredCount={answeredCount}
                totalQuestions={questions.length}
                isAnswerSelected={selectedAnswer !== undefined}
                isFirstQuestion={currentQuestion === 0}
                isLastQuestion={currentQuestion === questions.length - 1}
                onBack={onBack}
                onNext={onNext}
              />
            </div>
          </div>
        </div>
      </section>
      {isEndPage && (
        <EndPage
          onComplete={onFinishConfirm}
          onCancel={onFinishCancel}
          answeredCount={answeredCount}
          totalQuestions={questions.length}
        />
      )}
    </main>
  );
}

function ExamResultRoute({ selectedCategory, isFinished, resultProps }) {
  const { categoryId } = useParams();

  if (!selectedCategory || selectedCategory.id !== categoryId) {
    return <Navigate to="/" replace />;
  }

  if (!isFinished) {
    return <Navigate to={`/exam/${categoryId}`} replace />;
  }

  return (
    <main className="quiz-shell">
      <ResultScreen {...resultProps} />
    </main>
  );
}

function ExamCompleteRoute({ selectedCategory, isFinished, onShowResult, onRestart }) {
  const { categoryId } = useParams();

  if (!selectedCategory || selectedCategory.id !== categoryId) {
    return <Navigate to="/" replace />;
  }

  if (!isFinished) {
    return <Navigate to={`/exam/${categoryId}`} replace />;
  }

  return (
    <ExamCompleteScreen
      onShowResult={() => onShowResult(categoryId)}
      onRestart={onRestart}
    />
  );
}

function App() {
  const navigate = useNavigate();
  const { categories, loading: categoriesLoading } = useCategories();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [candidateName, setCandidateName] = useState('');
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState([]);
  const [examStartedAt, setExamStartedAt] = useState(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isEndPage, setIsEndPage] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const answeredCount = selectedAnswers.filter((answer) => answer !== undefined).length;
  const categoryQuestionCount = selectedCategory?.questionCount ?? questions.length ?? 15;
  const examDurationSeconds = getExamDurationSeconds(categoryQuestionCount);
  const score = selectedAnswers.reduce(
    (total, answer, index) => total + (answer === questions[index].answer ? 1 : 0),
    0,
  );

  useEffect(() => {
    if (!selectedCategory || examStartedAt === null || isFinished) {
      return undefined;
    }

    const timerId = window.setInterval(() => {
      const elapsed = Math.floor((Date.now() - examStartedAt) / 1000);
      if (elapsed >= examDurationSeconds) {
        setElapsedSeconds(examDurationSeconds);
        setIsEndPage(false);
        setIsFinished(true);
        navigate(`/complete/${selectedCategory.id}`);
        return;
      }
      setElapsedSeconds(elapsed);
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [examDurationSeconds, examStartedAt, isFinished, navigate, selectedCategory]);

  function startExam(category, name = candidateName) {
    setSelectedCategory(category);
    setCandidateName(name);
    setQuestions(getRandomQuestions(category.questions, category.questionCount ?? 15, true));
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setExamStartedAt(Date.now());
    setElapsedSeconds(0);
    setIsEndPage(false);
    setIsFinished(false);
    navigate(`/exam/${category.id}`);
  }

  function selectAnswer(optionIndex) {
    setSelectedAnswers((answers) => {
      const nextAnswers = [...answers];
      nextAnswers[currentQuestion] = optionIndex;
      return nextAnswers;
    });
  }

  function requestExamFinish() {
    setIsEndPage(true);
  }

  function goToNext() {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((index) => index + 1);
    }
  }

  function restartQuiz() {
    setQuestions([]);
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setExamStartedAt(null);
    setElapsedSeconds(0);
    setIsEndPage(false);
    setIsFinished(false);
    navigate(`/setup/${selectedCategory.id}`);
  }

  function finishExam() {
    setIsEndPage(false);
    setIsFinished(true);
    navigate(`/complete/${selectedCategory.id}`);
  }

  function showResult(categoryId) {
    navigate(`/result/${categoryId}`);
  }

  function changeCategory() {
    setSelectedCategory(null);
    setCandidateName('');
    setQuestions([]);
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setExamStartedAt(null);
    setElapsedSeconds(0);
    setIsEndPage(false);
    setIsFinished(false);
    navigate('/setup/occupation');
  }

  function selectCategory(category) {
    setSelectedCategory(null);
    setCandidateName('');
    setQuestions([]);
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setExamStartedAt(null);
    setElapsedSeconds(0);
    setIsEndPage(false);
    setIsFinished(false);
    navigate(`/setup/${category.id}`);
  }

  return (
    <Routes>
      <Route
        path="/"
        element={<CategorySelect categories={categories} onSelect={selectCategory} />}
      />
      <Route
        path="/setup/occupation"
        element={<CategorySelect categories={categories} onSelect={selectCategory} />}
      />
      <Route
        path="/setup/:categoryId"
        element={(
          <ExamSetupRoute
            categories={categories}
            loading={categoriesLoading}
            onStart={startExam}
            onBack={changeCategory}
          />
        )}
      />
      <Route
        path="/complete/:categoryId"
        element={(
          <ExamCompleteRoute
            selectedCategory={selectedCategory}
            isFinished={isFinished}
            onShowResult={showResult}
            onRestart={restartQuiz}
          />
        )}
      />
      <Route
        path="/exam/:categoryId"
        element={(
          <ExamRoute
            selectedCategory={selectedCategory}
            questions={questions}
            currentQuestion={currentQuestion}
            selectedAnswers={selectedAnswers}
            answeredCount={answeredCount}
            elapsedSeconds={elapsedSeconds}
            isEndPage={isEndPage}
            isFinished={isFinished}
            onChangeCategory={changeCategory}
            onFinishRequest={requestExamFinish}
            onFinishConfirm={finishExam}
            onFinishCancel={() => setIsEndPage(false)}
            onQuestionSelect={setCurrentQuestion}
            onAnswerSelect={selectAnswer}
            onBack={() => setCurrentQuestion((index) => index - 1)}
            onNext={goToNext}
          />
        )}
      />
      <Route
        path="/result/:categoryId"
        element={(
          <ExamResultRoute
            selectedCategory={selectedCategory}
            isFinished={isFinished}
            resultProps={{
              candidateName,
              examTitle: selectedCategory?.headerTitle ?? '',
              questions,
              selectedAnswers,
              score,
              totalQuestions: questions.length,
              answeredCount,
              onRestart: restartQuiz,
            }}
          />
        )}
      />
      <Route
        path="/image-credits"
        element={(
          <Suspense fallback={null}>
            <ImageCredits />
          </Suspense>
        )}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;