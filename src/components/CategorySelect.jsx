import { useMemo, useRef, useState } from 'react';
import logo from '../assets/Skills_Verification_Training_Center_Emblem-removebg-preview.png';

const PAGE_SIZE = 9;

const toBn = (value) => Number(value).toLocaleString('bn-BD');

function SearchIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
    </svg>
  );
}

function ArrowIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ClockIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" strokeLinecap="round" />
    </svg>
  );
}

function ListIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M9 6h11M9 12h11M9 18h11" strokeLinecap="round" />
      <circle cx="4.5" cy="6" r="1" fill="currentColor" />
      <circle cx="4.5" cy="12" r="1" fill="currentColor" />
      <circle cx="4.5" cy="18" r="1" fill="currentColor" />
    </svg>
  );
}

function PhoneIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path
        d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CategorySelect({ categories, onSelect }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const categoriesRef = useRef(null);

  const totalQuestions = useMemo(
    () => categories.reduce((sum, category) => sum + (category.questions?.length ?? 0), 0),
    [categories],
  );

  const filteredCategories = useMemo(() => {
    const normalizedTerm = searchTerm.trim().toLowerCase();
    if (!normalizedTerm) return categories;

    return categories.filter((category) =>
      [category.title, category.headerTitle, category.description, category.id]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(normalizedTerm),
    );
  }, [categories, searchTerm]);

  const visibleCategories = filteredCategories.slice(0, visibleCount);
  const isShowingAll = visibleCount >= filteredCategories.length;

  function handleSearch(value) {
    setSearchTerm(value);
    setVisibleCount(PAGE_SIZE);
  }

  function scrollToCategories() {
    categoriesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <main className="min-h-screen bg-[#f5f7f6] font-sans text-[#172b2a]">
      {/* Hero (top bar sits inside it, sharing the same background) */}
      <header className="relative overflow-hidden bg-[linear-gradient(120deg,rgb(18,61,59),rgb(27,82,87)_45%,rgb(36,109,115))] text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border-40 border-white/5" />
        <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full border-30 border-white/4" />
      <nav className="relative">
        <div className="mx-auto flex w-full max-w-7xl items-center gap-3 px-5 pt-6 sm:px-8">
          <img className="h-14 w-14 shrink-0 object-contain" src={logo} alt="SVTC logo" />
          <div className="min-w-0 leading-tight">
            <p className="m-0 truncate text-base font-bold text-white sm:text-lg">স্কিল ভেরিফিকেশন ট্রেনিং সেন্টার</p>
            <p className="m-0 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f2c15b]">SVTC · Dhaka</p>
          </div>
          <a
            className="ml-auto inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#e7a52b] px-4 py-2.5 text-sm font-semibold text-[#123d3b] transition hover:bg-[#f2c15b] max-[480px]:px-3"
            href="tel:+8801620009550"
          >
            <PhoneIcon className="h-4 w-4" />
            <span className="max-[480px]:hidden">যোগাযোগ করুন</span>
          </a>
        </div>
      </nav>

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#f2c15b]/40 bg-[#f2c15b]/10 px-3 py-1 text-xs font-semibold text-[#f2c15b]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f2c15b]" />
              Takamol স্কিল ভেরিফিকেশন প্রস্তুতি
            </span>
            <h1 className="mb-4 mt-5 text-[clamp(30px,5vw,52px)] font-bold leading-[1.15] tracking-tight">
              আসল পরীক্ষার মতো করে
              <span className="block text-[#f2c15b]">MCQ অনুশীলন করুন</span>
            </h1>
            <p className="m-0 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              আপনার পেশার বিভাগ বেছে নিন, নির্ধারিত সময়ে পরীক্ষা দিন এবং সাথে সাথে ফলাফল জেনে নিন।
            </p>

            <label className="relative mt-8 block max-w-xl">
              <span className="sr-only">বিভাগ খুঁজুন</span>
              <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#5d726f]" />
              <input
                type="text"
                value={searchTerm}
                onChange={(event) => handleSearch(event.target.value)}
                onKeyDown={(event) => event.key === 'Enter' && scrollToCategories()}
                placeholder="পেশা খুঁজুন, যেমন: Cleaner, Driver..."
                className="w-full rounded-xl border-0 bg-white py-4 pl-12 pr-32 text-base text-[#173e3a] shadow-[0_12px_32px_rgba(0,0,0,0.18)] outline-none placeholder:text-[#8a9a97] focus:ring-4 focus:ring-[#f2c15b]/50"
              />
              <button
                type="button"
                onClick={scrollToCategories}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-[#e7a52b] px-4 py-2.5 text-sm font-bold text-[#123d3b] transition hover:bg-[#f2c15b]"
              >
                খুঁজুন
              </button>
            </label>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { value: toBn(categories.length), label: 'পরীক্ষার বিভাগ' },
              { value: `${toBn(totalQuestions)}+`, label: 'অনুশীলনী প্রশ্ন' },
              { value: 'টাইমার', label: 'আসল পরীক্ষার মতো সময়' },
              { value: 'তাৎক্ষণিক', label: 'ফলাফল ও বিশ্লেষণ' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-sm">
                <p className="m-0 text-[clamp(22px,3vw,32px)] font-bold text-white">{stat.value}</p>
                <p className="mt-1 text-sm text-white/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Categories */}
      <section ref={categoriesRef} className="mx-auto w-full max-w-7xl scroll-mt-6 px-5 pb-16 pt-12 sm:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-[#b97816]">পরীক্ষার বিভাগ</p>
            <h2 className="m-0 text-[clamp(24px,3.5vw,34px)] font-bold leading-tight text-[#123d3b]">কাজের ক্ষেত্র বেছে নিন</h2>
          </div>
          <span className="rounded-full border border-[#d7dfd9] bg-white px-4 py-2 text-sm font-semibold text-[#52635d]">
            {searchTerm.trim()
              ? `${toBn(filteredCategories.length)}টি ফলাফল`
              : `মোট ${toBn(filteredCategories.length)}টি বিভাগ`}
          </span>
        </div>

        {visibleCategories.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {visibleCategories.map((category) => {
              const questionCount = category.questionCount ?? 15;
              return (
                <button
                  className="group flex flex-col rounded-2xl border border-[#e1e8e6] bg-white p-6 text-left shadow-[0_1px_2px_rgba(18,61,59,0.04)] transition duration-200 hover:-translate-y-1 hover:border-[rgb(36,109,115)] hover:shadow-[0_18px_40px_rgba(27,82,87,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgb(36,109,115)]"
                  type="button"
                  key={category.id}
                  onClick={() => onSelect(category)}
                >
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <span className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-[#e4f2f3] p-2 transition group-hover:bg-[#d3e8e9]">
                      <img className="h-full w-full object-contain" src={category.image} alt={category.imageAlt} loading="lazy" />
                    </span>
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-[#e1e8e6] text-[rgb(36,109,115)] transition group-hover:border-[rgb(36,109,115)] group-hover:bg-[rgb(36,109,115)] group-hover:text-white">
                      <ArrowIcon className="h-4 w-4" />
                    </span>
                  </div>
                  <h3 className="m-0 text-lg font-bold text-[#123d3b]">{category.title}</h3>
                  {category.headerTitle && (
                    <p className="mt-0.5 text-sm font-medium text-[rgb(36,109,115)]">{category.headerTitle}</p>
                  )}
                  <p className="mb-5 mt-3 flex-1 text-sm leading-relaxed text-[#66727d]">{category.description}</p>
                  <div className="flex items-center gap-4 border-t border-[#eef2f1] pt-4 text-xs font-semibold text-[#52635d]">
                    <span className="inline-flex items-center gap-1.5">
                      <ListIcon className="h-4 w-4 text-[rgb(36,109,115)]" />
                      {toBn(questionCount)}টি প্রশ্ন
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <ClockIcon className="h-4 w-4 text-[rgb(36,109,115)]" />
                      {toBn(questionCount * 2)} মিনিট
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#bdd0d1] bg-white p-12 text-center">
            <SearchIcon className="mx-auto h-10 w-10 text-[#9cc5c7]" />
            <p className="mt-4 text-lg font-semibold text-[#173e3a]">কোনো বিভাগ পাওয়া যায়নি</p>
            <p className="mt-1 text-sm text-[#66727d]">অন্য শব্দ দিয়ে খুঁজে দেখুন।</p>
          </div>
        )}

        {filteredCategories.length > PAGE_SIZE && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() =>
                setVisibleCount(isShowingAll ? PAGE_SIZE : (previous) => Math.min(previous + PAGE_SIZE, filteredCategories.length))
              }
              className="inline-flex items-center gap-2 rounded-xl border border-[#d7dfd9] bg-white px-6 py-3 text-sm font-semibold text-[#123d3b] shadow-sm transition hover:border-[rgb(36,109,115)] hover:text-[rgb(36,109,115)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgb(36,109,115)]"
            >
              {isShowingAll ? 'কম দেখুন' : `আরও দেখুন (${toBn(filteredCategories.length - visibleCount)}টি বাকি)`}
              <ArrowIcon className={`h-4 w-4 ${isShowingAll ? '-rotate-90' : 'rotate-90'}`} />
            </button>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-[#0f3331] text-white">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <img className="h-14 w-14 shrink-0 object-contain" src={logo} alt="SVTC logo" />
              <div>
                <p className="m-0 text-xs font-bold uppercase tracking-[0.14em] text-[#f2c15b]">SVTC · Dhaka</p>
                <h2 className="mt-1 text-lg font-bold leading-snug">স্কিল ভেরিফিকেশন ট্রেনিং সেন্টার</h2>
              </div>
            </div>
            <p className="m-0 max-w-md text-sm leading-relaxed text-white/70">
              আলম ম্যানশন (৪র্থ তলা), ৫৭১ বেগম রোকেয়া সরণি, কাজী পাড়া, ঢাকা-১২১৬। কাজী পাড়া বাস স্ট্যান্ড ও মেট্রোরেলের ২৮৪ নং পিলারের ঠিক
              পূর্ব পাশে, প্রিমিয়াম সুইটস ভবন।
            </p>
            <a
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#f2c15b] transition hover:text-white"
              href="https://maps.app.goo.gl/WP22oecvgFardW4w7?g_st=ic"
              target="_blank"
              rel="noreferrer"
            >
              Google Maps-এ দেখুন <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#f2c15b]">কীভাবে আসবেন</h3>
            <p className="m-0 text-sm leading-relaxed text-white/70">
              মেট্রোরেলের কাজী পাড়া স্টেশনের ‘B’ গেট দিয়ে নেমে বা কাজী পাড়া বাস স্ট্যান্ডে নেমে সোজা ২ মিনিট হাঁটুন। প্রিমিয়াম সুইটস ভবনের
              ৪র্থ তলায় চলে আসুন।
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#f2c15b]">যোগাযোগ</h3>
              <a className="flex items-center gap-2 text-base font-semibold transition hover:text-[#f2c15b]" href="tel:+8801620009550">
                <PhoneIcon className="h-4 w-4 text-white/60" /> +880 1620-009550
              </a>
              <a className="mt-2 flex items-center gap-2 text-sm text-white/80 transition hover:text-[#f2c15b]" href="tel:+8801954456543">
                <PhoneIcon className="h-4 w-4 text-white/60" /> +880 1954-456543
              </a>
            </div>
            <div>
              <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#f2c15b]">খোলার সময়</h3>
              <p className="m-0 text-sm text-white/80">শনিবার–বুধবার · সকাল ১১টা–সন্ধ্যা ৭টা</p>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-2 px-5 py-4 text-xs text-white/60 sm:px-8">
            <span>© {new Date().getFullYear()} স্কিল ভেরিফিকেশন ট্রেনিং সেন্টার</span>
            <span>
              Takamol MCQ · Developed by <span className="font-semibold text-[#f2c15b]">Morshed Siam</span>
            </span>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default CategorySelect;
