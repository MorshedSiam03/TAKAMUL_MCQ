import credits from 'virtual:image-credits';
import { Link } from 'react-router-dom';

const isWebLink = (url) => /^https?:\/\//.test(url);

function ImageCredits() {
  return (
    <main className="min-h-screen bg-[#f5f7f6] px-5 py-10 text-[#172b2a] sm:px-8">
      <div className="mx-auto max-w-4xl">
        <Link className="text-sm font-semibold text-[rgb(36,109,115)] underline underline-offset-4" to="/">
          হোমে ফিরে যান
        </Link>
        <h1 className="mb-2 mt-5 text-3xl font-bold text-[#123d3b]">ছবির কৃতজ্ঞতা</h1>
        <p className="mb-8 text-[#52635d]">নতুন পরীক্ষাগুলোর প্রশ্নে ব্যবহৃত ছবির উৎস, নির্মাতা ও লাইসেন্স।</p>
        {credits.length === 0 ? (
          <p className="rounded-xl border border-[#e1e8e6] bg-white p-6">এখনও কোনো ছবি যোগ করা হয়নি।</p>
        ) : (
          <ul className="divide-y divide-[#eef2f1] rounded-xl border border-[#e1e8e6] bg-white">
            {credits.map((credit) => (
              <li className="flex items-center gap-4 p-4" key={`${credit.trade_id}/${credit.file}`}>
                <img
                  className="h-16 w-16 shrink-0 object-contain"
                  src={`/trades/${credit.trade_id}/${credit.file}`}
                  alt=""
                  loading="lazy"
                />
                <div className="min-w-0 text-sm leading-relaxed">
                  <p className="m-0 wrap-anywhere">
                    {credit.author || 'অজানা'} · {credit.licence}
                  </p>
                  {credit.changes && <p className="m-0 text-[#52635d]">পরিবর্তন: {credit.changes}</p>}
                  {isWebLink(credit.source_url) && (
                    <a className="text-[rgb(36,109,115)] underline" href={credit.source_url} target="_blank" rel="noreferrer">
                      মূল ছবি
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}

export default ImageCredits;
