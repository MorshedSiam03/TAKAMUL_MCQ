import { useRef, useState } from 'react';

/** A question picture: small, so the question stays in view, and full screen when tapped. Tap again there to enlarge it. */
function ZoomableImage({ src, alt }) {
  const dialogRef = useRef(null);
  const [isEnlarged, setIsEnlarged] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  if (hasFailed) {
    return (
      <p className="mb-6 rounded border border-dashed border-[#9cc5c7] bg-white p-4 text-sm text-[#52635d]">
        ছবিটি লোড হয়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।
      </p>
    );
  }

  return (
    <>
      <button
        type="button"
        className="mb-4 block w-fit max-w-full cursor-zoom-in rounded border border-[#c4dcdd] bg-white p-1.5 max-[600px]:mb-3 max-[600px]:flex max-[600px]:items-center max-[600px]:gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b5257]"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={`${alt}, বড় করে দেখুন`}
      >
        <img className="mx-auto block shrink-0 h-[clamp(84px,18vh,150px)] max-[600px]:h-[clamp(72px,13vh,100px)] w-auto max-w-full object-contain max-[600px]:max-w-[60%]" src={src} alt={alt} onError={() => setHasFailed(true)} />
        <span className="mt-1 block text-center text-xs text-[#5b7f82] max-[600px]:mt-0 max-[600px]:text-left">বড় করে দেখতে ছবিতে চাপুন</span>
      </button>

      <dialog
        ref={dialogRef}
        className="m-0 h-full max-h-none w-full max-w-none bg-white p-0 backdrop:bg-black/70"
        onClose={() => setIsEnlarged(false)}
        aria-label={alt}
      >
        <div className="flex h-full flex-col">
          <div className="flex shrink-0 justify-end border-b border-[#c4dcdd] p-2">
            <button
              type="button"
              className="rounded-md bg-[#1b5257] px-5 py-3 text-base font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b5257]"
              onClick={() => dialogRef.current?.close()}
            >
              বন্ধ করুন
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-auto">
            <button
              type="button"
              className={`block h-full ${isEnlarged ? 'w-[220%] cursor-zoom-out' : 'w-full cursor-zoom-in'}`}
              onClick={() => setIsEnlarged((value) => !value)}
              aria-label={isEnlarged ? 'ছবি ছোট করুন' : 'ছবি আরও বড় করুন'}
            >
              <img className={isEnlarged ? 'w-full' : 'h-full w-full object-contain p-2'} src={src} alt={alt} />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}

export default ZoomableImage;
