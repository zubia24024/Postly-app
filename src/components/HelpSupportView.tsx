import React, { useState } from 'react';
import { ChevronDown, CheckCircle2, Search, Send } from 'lucide-react';
import { HELP_FAQS } from '../data/sampleData';

interface HelpSupportViewProps {
  defaultEmail: string;
}

export const HelpSupportView: React.FC<HelpSupportViewProps> = ({ defaultEmail }) => {
  const [search, setSearch] = useState('');
  const [openId, setOpenId] = useState<string>(HELP_FAQS[0].id);
  const [subject, setSubject] = useState('');
  const [email, setEmail] = useState(defaultEmail);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const filteredFaqs = HELP_FAQS.filter((faq) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return faq.question.toLowerCase().includes(q) || faq.answer.toLowerCase().includes(q);
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) {
      setError('Please add both a subject and a short message.');
      return;
    }
    setError('');
    setSubmitted(true);
    setSubject('');
    setMessage('');
  };

  return (
    <div className="max-w-4xl space-y-8">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
          Help & support
        </h1>
        <p className="text-sm text-[#94A3B8]">
          Quick answers about this Postly prototype and how your local workspace behaves.
        </p>
      </div>

      {/* FAQ search + accordion */}
      <section className="space-y-4">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search help articles…"
            className="w-full min-h-[40px] rounded-xl border border-[#1F2B42] bg-[#0C111C] pl-10 pr-3.5 py-2 text-sm text-white placeholder-[#64748B] focus:border-[#2E7BFF] focus:outline-none"
          />
        </div>

        <div className="divide-y divide-[#1F2B42] rounded-2xl border border-[#1F2B42] bg-[#0C111C] overflow-hidden">
          {filteredFaqs.length === 0 ? (
            <div className="p-6 text-center space-y-2.5">
              <p className="text-sm text-[#94A3B8]">No questions matched your search.</p>
              <button
                type="button"
                onClick={() => setSearch('')}
                className="inline-flex min-h-[34px] items-center rounded-lg border border-[#2B3B5A] bg-[#111827] px-3 py-1.5 text-xs font-medium text-[#E2E8F0] hover:border-[#2E7BFF] hover:text-white cursor-pointer"
              >
                Clear search
              </button>
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-white hover:bg-[#111827] transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#60A5FA] transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm leading-relaxed text-[#94A3B8]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* Contact form (simulated) */}
      <section className="rounded-2xl border border-[#1F2B42] bg-[#0C111C] p-6 space-y-5">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-white">Send feedback (simulated)</h2>
          <p className="text-xs text-[#94A3B8]">
            Demo contact form for prototype testing — messages are not sent externally.
          </p>
        </div>

        {submitted ? (
          <div className="flex items-start gap-3 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-emerald-200">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
            <div className="space-y-2">
              <p className="font-medium text-white">Feedback recorded locally</p>
              <p className="text-xs text-[#CBD5E1]">
                Thanks for testing Postly. In a live build, this message would go to our support inbox.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-xs font-medium text-[#60A5FA] hover:text-[#93C5FD] cursor-pointer"
              >
                Send another message
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="help-subject" className="block text-xs font-medium text-[#CBD5E1]">
                  Subject
                </label>
                <input
                  id="help-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Feature idea or question"
                  className="w-full min-h-[42px] rounded-xl border border-[#1F2B42] bg-[#06090F] px-3.5 py-2 text-sm text-white placeholder-[#64748B] focus:border-[#2E7BFF] focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="help-email" className="block text-xs font-medium text-[#CBD5E1]">
                  Reply email
                </label>
                <input
                  id="help-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full min-h-[42px] rounded-xl border border-[#1F2B42] bg-[#06090F] px-3.5 py-2 text-sm text-white focus:border-[#2E7BFF] focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="help-message" className="block text-xs font-medium text-[#CBD5E1]">
                Message
              </label>
              <textarea
                id="help-message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Tell us what you are trying to do in Postly…"
                className="w-full rounded-xl border border-[#1F2B42] bg-[#06090F] p-3.5 text-sm text-white placeholder-[#64748B] focus:border-[#2E7BFF] focus:outline-none"
              />
            </div>

            {error && <p className="text-sm text-rose-300">{error}</p>}

            <button
              type="submit"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#2E7BFF] px-5 py-2.5 text-sm font-semibold text-white electric-glow transition-all hover:bg-[#1D68EC] cursor-pointer"
            >
              <Send className="h-4 w-4" />
              Send message
            </button>
          </form>
        )}
      </section>
    </div>
  );
};
