import { useState } from 'react';

function ExamStartModal({ category, status = 'ready', onRetry, onStart, onBack }) {
  const [candidateName, setCandidateName] = useState('স্কিল ভেরিফিকেশন ট্রেনিং সেন্টার');
  const [isClosing, setIsClosing] = useState(false);
  const [closeAction, setCloseAction] = useState(null);

  function closeWithAnimation(action) {
    setCloseAction(() => action);
    setIsClosing(true);
  }

  function submitExamStart(event) {
    event.preventDefault();
    const trimmedName = candidateName.trim();
    if (status === 'ready' && trimmedName && !isClosing) {
      closeWithAnimation(() => onStart(trimmedName));
    }
  }

  function finishClosingAnimation() {
    if (isClosing) {
      closeAction?.();
    }
  }

  return (
    <div className="fixed inset-0 z-20 grid place-items-center bg-[rgba(23,33,43,0.52)] p-4 backdrop-blur-sm">
      <form
        className={`modal-panel w-full max-w-lg rounded-2xl border border-[#dce3e8] bg-white p-6 shadow-[0_24px_70px_rgba(27,82,87,0.24)] sm:p-9${isClosing ? ' is-closing' : ''}`}
        onSubmit={submitExamStart}
        onAnimationEnd={finishClosingAnimation}
        aria-labelledby="exam-start-title"
      >
        <p className="mb-2 font-sans text-xs font-bold uppercase tracking-wider text-[rgb(36,109,115)]">Takamol MCQ</p>
        <h2 id="exam-start-title" className="mb-6 text-2xl font-bold text-[rgb(27,82,87)]">পরীক্ষা শুরু করার তথ্য</h2>

        <label className="mb-4 block font-sans text-sm font-semibold text-[#17212b]">
          পরীক্ষার্থীর নাম
          <input
            className="mt-2 block min-h-12 w-full rounded-lg border border-[#cbd5db] bg-white px-4 text-base font-normal outline-none transition focus:border-[rgb(36,109,115)] focus:ring-2 focus:ring-[rgba(36,109,115,0.2)]"
            type="text"
            name="candidateName"
            autoComplete="name"
            value={candidateName}
            onChange={(event) => setCandidateName(event.target.value)}
            placeholder="আপনার নাম লিখুন"
            required
            autoFocus
          />
        </label>

        <label className="mb-7 block font-sans text-sm font-semibold text-[#17212b]">
          পরীক্ষার নাম
          <input
            className="mt-2 block min-h-12 w-full rounded-lg border border-[#dce3e8] bg-[#f4f7f8] px-4 text-base font-normal text-[#52616b]"
            type="text"
            value={category.headerTitle}
            readOnly
          />
        </label>

        {status === 'failed' && (
          <div className="mb-5 rounded-lg border border-[#e3b4a8] bg-[#fdf3f0] p-4 text-sm text-[#7c2d1e]" role="alert">
            <p className="mb-3">প্রশ্ন লোড হয়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।</p>
            <button className="rounded-md bg-[#7c2d1e] px-4 py-2 font-bold text-white" type="button" onClick={onRetry}>
              আবার চেষ্টা করুন
            </button>
          </div>
        )}

        <div className="flex items-center gap-3">
          <button
            className="min-h-14 rounded-lg border border-[rgb(36,109,115)] bg-white px-4 py-2 font-sans text-sm font-bold text-[rgb(27,82,87)] transition hover:bg-[#edf5ef] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgb(27,82,87)]"
            type="button"
            onClick={() => !isClosing && closeWithAnimation(onBack)}
            disabled={isClosing}
          >
            বাতিল
          </button>
          <button
            className="min-h-14 flex-1 rounded-lg bg-[rgb(27,82,87)] px-4 py-3 font-sans text-base font-bold text-white shadow-[0_5px_14px_rgba(27,82,87,0.2)] transition hover:bg-[rgb(36,109,115)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgb(27,82,87)]"
            type="submit"
            disabled={isClosing || status !== 'ready'}
          >
            {status === 'loading' ? 'প্রশ্ন লোড হচ্ছে...' : 'পরীক্ষা শুরু করুন'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ExamStartModal;