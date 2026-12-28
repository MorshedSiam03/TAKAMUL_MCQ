# Takamol MCQ

Practice exams in Bangla for Bangladeshi workers (React, Vite, Tailwind). Goal: every occupation in `data-import/occupations.csv` (651) opens an exam. Work by exam trade (`data-import/exam-trades.csv`, 165), not one bank per occupation.

## Locked categories: do not touch

Categories that already have questions are locked, even with fewer than 100. Never edit, delete, reorder or add to their questions (`src/data/*.json`, and the banks in the SVTC admin panel). Exception, unlocked by the owner: 14 old categories whose text was lost and reads only `?????` (`welder`, `welding-worker`, `blacksmith`, `barista`, `chef`, `waiter`, `building-electrician`, `butcher`, `plumber`, `laundry-man`, `power-cable-connector`, `power-line-operator`, `workshop-worker`, `street-cleaner-worker`). The site hides them; leave their old files alone and give their trades new files like any other. Only add missing trades: the `todo` rows of `data-import/progress.csv`, from the top.

## Where things are

- `src/data/*.json`: locked banks. The live site replaces them with the list from the SVTC API (`src/lib/useCategories.js`).
- `public/trades/<trade_id>/questions.json`: one file per new trade, with its pictures beside it (`img-001.png`). Downloaded only when that exam opens, then kept offline.
- `data-import/occupation-trade-map.csv`: the trade of each occupation. `low` means a person still has to check it.
- `data-import/category-links.csv`: which locked category covers which trade, and occupations that open one category directly.
- `data-import/progress.csv`: `locked`, `todo` or `done`. Only `done` trades appear on the site.
- `data-import/image-credits.csv` (shown at `/image-credits`), `photos-needed.csv`, `needs-review.md`, `photos/`.

## New trade file

```json
{
  "title": "Plasterer",
  "headerTitle": "প্লাস্টার মিস্ত্রি পরীক্ষা",
  "description": "এক লাইনে পরীক্ষার বিষয়",
  "questionCount": 15,
  "questions": [
    {
      "topic": "safety",
      "question": "...",
      "image": "/trades/5/img-001.png",
      "imageAlt": "প্রশ্নের ছবি",
      "options": ["...", "...", "...", "..."],
      "answer": 0
    }
  ]
}
```

- `answer` is the position of the correct option, 0 to 3. `image` and `imageAlt` are optional.
- `topic` is `safety`, `problem`, `task`, `tools` or `picture`; the validator uses it to check the mix.
- `questionCount` is how many questions one exam asks (15 if left out). The time is 2 minutes per question; do not change that.
- Check with `npm run validate-questions -- <trade_id>`. When it passes and has been reviewed, add `--done` to publish it on the next build.

## QUESTION RULES (new trades only)

### Style
- Technical questions about the real work of that trade, in simple Bangla. Keep English terms workers really use (grinder, MCB, PPE).
- Each question: 70-80 words. Describe the workplace, the task, what went wrong and the important details, then ask one clear question. Every detail must matter or be a believable distraction, no filler.
- Exactly 4 options of 20-40 words each, within 3 words of each other, in the same sentence style.
- Options must be very confusing: similar opening, with the difference in one step, the order, the tool or the reason. Wrong options are real mistakes workers make. No silly options.
- Exactly ONE option is correct, and an experienced worker must be able to say why. If two could be right, rewrite it.
- No "all of the above" or "none of the above".

### Mix per 100 questions
- 20 worker safety, PPE and emergencies
- 25 problem solving: a fault or problem happens, how to find the cause and fix it
- 20 given a task: does the worker understand the job, the right order and the right method
- 15 machines and tools: which one does what, and which to choose
- 20 picture questions: recognise the machine, tool, part or sign shown, or know what it is used for (same lengths)

### Pictures
- Clean PNG: one item, transparent or white background, no watermark, no text or brand name that gives away the answer.
- Look in this order: (1) the user's files in data-import/photos, (2) Openverse and Wikimedia Commons, (3) Google Images only with Usage Rights set to "Creative Commons licenses", after opening the source page and confirming the licence.
- If a good photo has a busy background and its licence allows changes, remove the background and save it as PNG.
- Look at every picture and confirm it shows the right item. Max 800 px wide, about 150 KB or less.
- File name, alt text and caption must not give away the answer. Use names like img-001.png.
- Record source link, author and licence in data-import/image-credits.csv, and show credits on a page of the site.
- If no suitable picture exists, add the item to data-import/photos-needed.csv and write a normal technical question instead.

### Accuracy
- Write original practice questions. Never claim they are real or leaked exam questions.
- Do not guess laws, phone numbers, limits or measurements. If unsure, leave it out or add it to data-import/needs-review.md.

### Example (follow this length and difficulty)
আপনি একটি ওয়ার্কশপে নিরাপত্তা চশমা ও গ্লাভস পরে অ্যাঙ্গেল গ্রাইন্ডার দিয়ে মোটা লোহার পাত কাটছেন। কাজের মাঝখানে হঠাৎ মেশিন থেকে অস্বাভাবিক শব্দ আসতে শুরু করল এবং কাটিং ডিস্ক জোরে কাঁপতে লাগল। আপনার পাশে আরও দুইজন কর্মী কাজ করছেন এবং সুপারভাইজার কাজটি দ্রুত শেষ করতে বলেছেন। ডিস্কটি আজ সকালেই নতুন লাগানো হয়েছে, তবে লাগানোর আগে কেউ সেটি পরীক্ষা করেনি। এই অবস্থায় দুর্ঘটনা এড়াতে এবং সমস্যার আসল কারণ খুঁজে সমাধান করতে আপনি কোন কাজটি করবেন?

- ক) সাথে সাথে সুইচ বন্ধ করব, ডিস্ক পুরো থামলে প্লাগ খুলব, তারপর ডিস্কে ফাটল ও নাট ঢিলা আছে কি না দেখব এবং ত্রুটি থাকলে ডিস্ক বদলাব
- খ) সাথে সাথে সুইচ বন্ধ করব, ডিস্ক পুরো থামলে প্লাগ লাগানো রেখেই নাট শক্ত করব, তারপর মেশিন চালিয়ে কাঁপুনি কমেছে কি না দেখব এবং কাজ শেষ করব
- গ) সাথে সাথে সুইচ বন্ধ করব, ঘুরন্ত ডিস্ক লোহার পাতে চেপে দ্রুত থামাব, তারপর প্লাগ খুলে ডিস্কে ফাটল আছে কি না দেখব এবং ত্রুটি থাকলে ডিস্ক বদলাব
- ঘ) সাথে সাথে হাতের চাপ কমাব, কম চাপে চলমান কাটটি শেষ করব, তারপর সুইচ বন্ধ করে প্লাগ খুলব এবং ডিস্কে ফাটল থাকলে সেটি নতুন ডিস্ক দিয়ে বদলাব

সঠিক: ক
