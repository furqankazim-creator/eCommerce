import { FormEvent, useState } from 'react';
import { CheckCircle2, ShieldCheck, Star } from 'lucide-react';

interface SubmittedReview {
  id: string;
  name: string;
  city: string;
  rating: number;
  comment: string;
  date: string;
}

export function ReviewsSection() {
  const [reviews, setReviews] = useState<SubmittedReview[]>(() => {
    try {
      const saved = localStorage.getItem('store_real_reviews_v1');
      return saved ? (JSON.parse(saved) as SubmittedReview[]) : [];
    } catch {
      return [];
    }
  });

  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [thanks, setThanks] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const entry: SubmittedReview = {
      id: String(Date.now()),
      name: name.trim(),
      city: city.trim() || 'Pakistan',
      rating,
      comment: comment.trim(),
      date: new Date().toLocaleDateString('en-PK'),
    };

    const next = [entry, ...reviews];
    setReviews(next);
    try {
      localStorage.setItem('store_real_reviews_v1', JSON.stringify(next));
    } catch {
      // ignore
    }

    setName('');
    setCity('');
    setRating(5);
    setComment('');
    setThanks(true);
    setTimeout(() => setThanks(false), 3000);
  };

  return (
    <section className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Honest Policy + Submitted Reviews */}
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#0E0E0E] bg-[#53C66E] px-3 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wider">
            <ShieldCheck className="h-3.5 w-3.5" />
            Verified Policy
          </span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#0E0E0E] sm:text-4xl">
            Customer Reviews
          </h2>
          <p className="mt-2 max-w-lg text-xs leading-relaxed text-[#555555] sm:text-sm">
            We do <strong>not</strong> post fake reviews or bought star ratings. Real buyer reviews appear here as customers share their experience.
          </p>

          <div className="mt-6 space-y-4">
            {reviews.length === 0 ? (
              <div className="neo-card !bg-[#F4F5F2] p-7">
                <p className="font-heading text-lg font-extrabold text-[#0E0E0E]">
                  No published reviews yet — be the first real buyer!
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#555555]">
                  Once your order arrives, share an honest note using the form on the right. In Phase 4/5, reviews can be tied directly to verified order numbers in MongoDB.
                </p>
              </div>
            ) : (
              reviews.map((rev) => (
                <div key={rev.id} className="neo-card p-5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-heading text-sm font-bold text-[#0E0E0E]">
                        {rev.name}
                      </p>
                      <p className="text-[11px] text-[#555555]">
                        {rev.city} · {rev.date}
                      </p>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`h-3.5 w-3.5 ${
                            s <= rev.rating
                              ? 'fill-[#C8F558] text-[#0E0E0E]'
                              : 'text-[#CCCCCC]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#333333]">
                    {rev.comment}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right: Write a Real Review Form */}
        <form onSubmit={handleSubmit} className="neo-card h-fit p-6 sm:p-7 lg:col-span-5">
          <h3 className="font-heading text-xl font-extrabold">Share Your Feedback</h3>
          <p className="mt-1 text-xs text-[#555555]">
            Ordered an appliance? Let other shoppers know how it performs.
          </p>

          {thanks && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border-[1.5px] border-[#0E0E0E] bg-[#C8F558] px-4 py-2.5 text-xs font-bold">
              <CheckCircle2 className="h-4 w-4" />
              Thank you! Your review has been added.
            </div>
          )}

          <div className="mt-5 space-y-3.5">
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name *"
                className="input-field py-2.5 text-xs"
              />
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Karachi area (e.g. Gulshan-e-Iqbal)"
                className="input-field py-2.5 text-xs"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold">Rating:</span>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} stars`}
                  className="p-0.5"
                >
                  <Star
                    className={`h-5 w-5 transition ${
                      star <= rating
                        ? 'fill-[#C8F558] text-[#0E0E0E]'
                        : 'text-[#CCCCCC]'
                    }`}
                  />
                </button>
              ))}
            </div>

            <textarea
              rows={3}
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write your honest experience..."
              className="input-field text-xs"
            />

            <button type="submit" className="btn-primary w-full text-xs">
              Post Honest Review
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
